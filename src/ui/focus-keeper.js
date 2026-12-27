// @ts-check
/**
 * Conserve le focus clavier quand une zone est reconstruite (US-72, WCAG 2.4.3).
 * Sans lui, le navigateur renvoie le focus au début de la page après chaque action.
 */

const FOCUSABLE = "a[href], button, input, select, textarea, summary, [tabindex='0']";

/** @param {string} value */
const quote = value => `"${value.replace(/["\\]/g, "\\$&")}"`;

/**
 * Sélecteur d'un élément d'après son identifiant ou ses attributs data-*.
 * @param {Element} el
 * @param {boolean} withValues
 */
function selectorOf(el, withValues) {
    if (withValues && el.id) return `[id=${quote(el.id)}]`;
    const attrs = [...el.attributes].filter(a => a.name.startsWith("data-") && a.name !== "data-i18n");
    return el.tagName.toLowerCase() + attrs.map(a => (withValues || a.name === "data-testid" ? `[${a.name}=${quote(a.value)}]` : `[${a.name}]`)).join("");
}

/**
 * Essaie de donner le focus : un élément désactivé ou dans un bloc replié le refuse.
 * @param {Element|null|undefined} el
 * @param {boolean} [preventScroll]
 */
function tryFocus(el, preventScroll = false) {
    if (!el || /** @type {any} */ (el).disabled || el.closest("details:not([open]) > :not(summary)")) return false;
    /** @type {HTMLElement} */ (el).focus({ preventScroll });
    return el.ownerDocument.activeElement === el;
}

/**
 * À appeler avant de reconstruire `root`. Renvoie la fonction qui replace le focus après la reconstruction :
 * même élément, sinon un autre bouton de la même carte, sinon l'élément équivalent voisin, sinon la zone elle-même.
 * @param {Element} root
 * @returns {() => void}
 */
export function keepFocus(root) {
    const active = root.ownerDocument.activeElement;
    if (!active || active === root || !root.contains(active)) return () => {};
    const exact = selectorOf(active, true);
    const similar = selectorOf(active, false);
    const scopeEl = active.parentElement?.closest("[data-testid], [data-siren], [data-category]");
    const scope = scopeEl && scopeEl !== root && root.contains(scopeEl) ? selectorOf(scopeEl, true) : "";
    const exactIndex = [...(scope && scopeEl ? scopeEl : root).querySelectorAll(exact)].indexOf(active);
    const similarIndex = [...root.querySelectorAll(similar)].indexOf(active);

    return () => {
        const scopeNow = scope ? root.querySelector(scope) : root;
        const same = scopeNow?.querySelectorAll(exact)[exactIndex];
        if (tryFocus(same, true)) return;
        if (same) {
            // Toujours là mais plus utilisable : on reste au plus près, dans le bloc repliable puis dans la même carte.
            if (tryFocus(same.closest("details")?.querySelector("summary"))) return;
            if (scope && [...(scopeNow?.querySelectorAll(FOCUSABLE) || [])].some(el => tryFocus(el))) return;
        }
        const others = [...root.querySelectorAll(similar)].filter(el => !(/** @type {any} */ (el).disabled));
        if (tryFocus(others[Math.min(similarIndex, others.length - 1)])) return;
        if (root.getAttribute("tabindex") !== "-1") return;
        if (![...root.querySelectorAll(FOCUSABLE)].some(el => tryFocus(el, true))) tryFocus(root, true);
    };
}
