// @ts-check
import { isAbortError } from "../services/http.js";

/**
 * Réponse de l'API (US-62) : adresse appelée et JSON reçu, avant toute transformation.
 * Chargée au clic, affichée seulement (le cache hors ligne du service worker garde ses propres règles).
 * @param {import("./app-context.js").AppContext} ctx
 */
export function createRawPanel(ctx) {
    const { dom } = ctx;
    const { h, replace } = dom;
    const root = h("div", { "data-testid": "raw-response", role: "group", tabindex: "-1" });
    /** @type {AbortController|null} */
    let controller = null;
    let siren = "";
    /** @type {{ status: "idle"|"loading"|"done"|"error", url: string, text: string, message: string }} */
    let state = { status: "idle", url: "", text: "", message: "" };

    async function load() {
        controller?.abort();
        controller = new AbortController();
        const mine = controller;
        state = { status: "loading", url: "", text: "", message: "" };
        ctx.announce(ctx.t("raw.loading"));
        render();
        try {
            const { url, data } = await ctx.api.getRawBySiren(siren, mine.signal);
            if (mine !== controller) return;
            state = { status: "done", url, text: JSON.stringify(data, null, 2), message: "" };
            ctx.announce(ctx.t("raw.loaded"));
        } catch (error) {
            if (isAbortError(error) || mine !== controller) return;
            state = { status: "error", url: "", text: "", message: ctx.errorMessage(error) };
        }
        render();
    }

    async function copy() {
        ctx.toast(ctx.t((await ctx.copy(state.text)) ? "raw.copied" : "share.failed"));
    }

    function render() {
        const t = ctx.t;
        if (state.status === "loading") return replace(root, h("p", { class: "muted", role: "status" }, t("raw.loading")));
        if (state.status !== "done")
            return replace(
                root,
                state.message ? h("p", { role: "alert", "data-testid": "raw-error" }, state.message) : null,
                h(
                    "button",
                    { type: "button", class: "button secondary", "data-testid": "raw-load", onclick: load },
                    t(state.status === "error" ? "common.retry" : "raw.show")
                )
            );
        replace(
            root,
            h(
                "p",
                { class: "raw-url" },
                h("b", {}, "GET "),
                h("a", { class: "official-link", href: state.url, target: "_blank", rel: "noopener noreferrer", "data-testid": "raw-url" }, state.url)
            ),
            h("pre", { class: "raw-json", role: "region", tabindex: "0", "aria-label": t("raw.title"), "data-testid": "raw-json" }, state.text),
            h(
                "div",
                { class: "actions" },
                h("button", { type: "button", class: "button secondary", "data-testid": "raw-copy", onclick: copy }, t("raw.copy")),
                h(
                    "button",
                    {
                        type: "button",
                        class: "button secondary",
                        "data-testid": "raw-hide",
                        onclick: () => {
                            state = { status: "idle", url: "", text: "", message: "" };
                            render();
                        }
                    },
                    t("raw.hide")
                )
            )
        );
    }

    return {
        /** @param {string} nextSiren */
        section(nextSiren) {
            if (nextSiren !== siren) {
                controller?.abort();
                controller = null;
                siren = nextSiren;
                state = { status: "idle", url: "", text: "", message: "" };
            }
            root.setAttribute("aria-label", ctx.t("raw.title"));
            render();
            return h(
                "article",
                { class: "panel detail-section span-all raw-panel" },
                h("p", { class: "eyebrow", role: "heading", "aria-level": "2" }, ctx.t("raw.eyebrow")),
                h("p", { class: "muted" }, ctx.t("raw.help")),
                root
            );
        }
    };
}
