import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { resolveShortcut } from "../../src/core/shortcuts.js";
import { createDom } from "../../src/ui/dom.js";

describe("focus conservé après une reconstruction (US-72)", () => {
    const { h, replace } = createDom(document);
    let root;
    beforeEach(() => {
        root = h("div");
        document.body.replaceChildren(root);
    });
    const card = (siren, { disabled = false, open = true } = {}) =>
        h(
            "article",
            { "data-siren": siren },
            h("button", { "data-fav": siren }, "♥"),
            h("button", { "data-testid": "left", disabled }, "←"),
            h("details", open ? { open: "" } : {}, h("summary", {}, "Notes"), h("button", { "data-testid": "save" }, "Enregistrer"))
        );
    const focused = () => document.activeElement;
    const focus = selector => root.querySelector(selector).focus();

    it("revient sur le même bouton de la même carte", () => {
        replace(root, card("1"), card("2"));
        focus("[data-siren='2'] [data-testid=left]");
        replace(root, card("2"), card("1"));
        expect(focused().closest("article").dataset.siren).toBe("2");
        expect(focused().dataset.testid).toBe("left");
    });

    it("passe à un autre bouton de la carte si le bouton est désactivé", () => {
        replace(root, card("1"), card("2"));
        focus("[data-siren='1'] [data-testid=left]");
        replace(root, card("1", { disabled: true }), card("2"));
        expect(focused().dataset.fav).toBe("1");
    });

    it("passe au voisin si l'élément a été supprimé", () => {
        replace(root, card("1"), card("2"), card("3"));
        focus("[data-fav='2']");
        replace(root, card("1"), card("3"));
        expect(focused().dataset.fav).toBe("3");
        replace(root, card("1"));
        expect(focused().dataset.fav).toBe("1");
    });

    it("va sur le titre d'un bloc qui s'est replié", () => {
        replace(root, card("1"));
        focus("[data-testid=save]");
        replace(root, card("1", { open: false }));
        expect(focused().tagName).toBe("SUMMARY");
    });

    it("reste dans une zone dédiée pendant un chargement, et ne prend jamais le focus sans raison", () => {
        root.setAttribute("tabindex", "-1");
        replace(root, h("button", {}, "Charger"));
        focus("button");
        replace(root, h("p", {}, "Chargement…"));
        expect(focused()).toBe(root);
        focused().blur();
        replace(root, h("button", {}, "Charger"));
        expect(focused()).toBe(document.body);
    });
});

describe("raccourci d'annulation (US-72)", () => {
    it("répond à z, sauf dans un champ ou si les raccourcis sont désactivés", () => {
        const context = { enabled: true, inField: false, pendingGo: false };
        expect(resolveShortcut({ key: "z" }, context).action).toEqual({ action: "undo" });
        expect(resolveShortcut({ key: "z", ctrlKey: true }, context).action).toBeNull();
        expect(resolveShortcut({ key: "z" }, { ...context, inField: true }).action).toBeNull();
        expect(resolveShortcut({ key: "z" }, { ...context, enabled: false }).action).toBeNull();
    });
});

describe("contraste des couleurs de texte (US-74, WCAG 1.4.3 et 1.4.11)", () => {
    const css = readFileSync(resolve(process.cwd(), "styles.css"), "utf8");
    const tokens = selector => {
        const start = css.indexOf(`${selector} {`);
        return Object.fromEntries([...css.slice(start, css.indexOf("}", start)).matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map(m => [m[1], m[2]]));
    };
    const light = tokens(":root");
    const dark = { ...light, ...tokens(':root[data-theme="dark"]') };
    const themes = {
        clair: light,
        sombre: dark,
        "clair renforcé": { ...light, ...tokens(':root[data-contrast="high"]') },
        "sombre renforcé": { ...dark, ...tokens(':root[data-contrast="high"]'), ...tokens(':root[data-contrast="high"][data-theme="dark"]') }
    };
    const luminance = hex => {
        const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a, b) => {
        const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
        return (x + 0.05) / (y + 0.05);
    };

    it("calcule le rapport de contraste du WCAG", () => {
        expect(ratio("#000000", "#ffffff")).toBeCloseTo(21, 5);
        expect(ratio("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
    });

    it.each(Object.entries(themes))("thème %s", (_, theme) => {
        for (const surface of ["bg", "surface", "section-bg"]) {
            for (const text of ["text", "muted", "link"]) expect(ratio(theme[text], theme[surface]), `${text} sur ${surface}`).toBeGreaterThanOrEqual(4.5);
            expect(ratio(theme["field-line"], theme[surface]), `bordure de champ sur ${surface}`).toBeGreaterThanOrEqual(3);
        }
        expect(ratio("#ffffff", theme.brand), "texte blanc des boutons").toBeGreaterThanOrEqual(4.5);
    });
});
