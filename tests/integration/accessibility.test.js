import { afterEach, describe, expect, it } from "vitest";
import { VIEWS } from "../../src/config.js";
import { fixtureTransport, mountApp, settle, until } from "./harness.js";

let app;
afterEach(async () => {
    await settle(5);
    app?.close();
    app = null;
});
const tid = id => `[data-testid=${id}]`;
const press = selector => {
    app.$(selector).focus();
    app.click(selector);
};
const focused = () => app.doc.activeElement;
const announced = () => app.text("#routeAnnouncer");

describe("clavier (US-72)", () => {
    it("garde le focus sur le bouton favori d'une carte", async () => {
        app = mountApp({ path: "?q=*" });
        await settle();
        press(`${tid("company-card-900000035")} [data-fav]`);
        expect(focused().getAttribute("data-fav")).toBe("900000035");
        expect(focused().getAttribute("aria-pressed")).toBe("true");
    });

    it("annule une suppression avec la touche z, sans déplacer le focus", async () => {
        app = mountApp({ path: "?q=*" });
        await settle();
        const fav = `${tid("company-card-900000035")} [data-fav]`;
        press(fav);
        press(fav);
        expect(app.stored("favorites")).toHaveLength(0);
        expect(announced()).toContain("touche Z");
        app.key("z");
        expect(app.stored("favorites")).toHaveLength(1);
        expect(focused().getAttribute("data-fav")).toBe("900000035");
        app.key("z");
        expect(app.stored("favorites")).toHaveLength(1);
    });

    it("n'annonce pas la touche z si les raccourcis sont désactivés", async () => {
        app = mountApp({ path: "?q=*", storage: { "fce:v2:prefs": '{"shortcuts":false}' } });
        await settle();
        const fav = `${tid("company-card-900000035")} [data-fav]`;
        app.click(fav);
        app.click(fav);
        expect(announced()).toContain("bouton Annuler");
        expect(announced()).not.toContain("touche Z");
    });

    it("ramène le focus au titre quand l'élément activé disparaît", async () => {
        app = mountApp({ path: "?view=compare&sirens=900000001" });
        await settle();
        press("[data-rm]");
        await settle();
        expect(focused().tagName).toBe("H2");
        expect(focused().closest("section").id).toBe("compareView");
    });

    it("ferme le menu avec Échap et rend le focus à son bouton", () => {
        app = mountApp();
        press("#menuToggle");
        app.$("#mainNav button").focus();
        app.key("Escape");
        expect(app.$("#menuToggle").getAttribute("aria-expanded")).toBe("false");
        expect(focused().id).toBe("menuToggle");
    });

    it("ferme les suggestions avec Tab", async () => {
        app = mountApp({ path: "?view=search" });
        app.type("#queryInput", "bou");
        await until(() => app.$$("#companySuggestions [role=option]").length > 0);
        expect(announced()).toMatch(/^\d+ suggestions?\. Utilise les flèches/);
        app.key("Tab", app.$("#queryInput"));
        expect(app.visible("#companySuggestions")).toBe(false);
    });
});

describe("lecteur d'écran (US-73)", () => {
    it("donne un seul titre de niveau 1 à chaque vue", async () => {
        app = mountApp({ path: "?view=detail&siren=900000001" });
        await settle();
        for (const view of VIEWS) expect(app.$$(`#${view}View :is(h1, [aria-level="1"])`), view).toHaveLength(1);
        const titles = app.$$('#detailRoot [role=heading][aria-level="2"]').map(e => e.textContent);
        expect(titles).toContain("DIRIGEANTS");
        expect(titles).toContain("FINANCES");
    });

    it("annonce la fiche chargée et l'erreur de chargement", async () => {
        app = mountApp({ path: "?view=detail&siren=900000001" });
        await settle();
        expect(announced()).toBe("Fiche chargée : BOULANGERIE DES TESTS");
        app.close();
        const { transport } = fixtureTransport(() => ({ status: 400, body: {} }));
        app = mountApp({ path: "?view=detail&siren=900000001", transport });
        await settle();
        expect(announced()).toContain("400");
    });

    it("met à jour l'état du bouton favori dans « À proximité »", async () => {
        app = mountApp({ path: "?view=nearby&lat=48.85&lon=2.35" });
        await settle();
        const fav = app.$("#nearbyGrid [data-fav]").dataset.fav;
        const pressed = () => app.$(`#nearbyGrid [data-fav="${fav}"]`).getAttribute("aria-pressed");
        press(`#nearbyGrid [data-fav="${fav}"]`);
        expect(pressed()).toBe("true");
        press(`#nearbyGrid [data-fav="${fav}"]`);
        expect(pressed()).toBe("false");
    });

    it("nomme chaque zone défilante accessible au clavier", async () => {
        app = mountApp({ path: "?view=detail&siren=900000001" });
        await settle();
        const zones = app.$$("div[tabindex='0'], pre[tabindex='0']");
        expect(zones.length).toBeGreaterThan(3);
        for (const zone of zones) {
            expect(zone.getAttribute("role"), zone.className).toBe("region");
            expect(zone.getAttribute("aria-label"), zone.className).toBeTruthy();
        }
    });
});

describe("déclaration d'accessibilité (US-76)", () => {
    it("s'ouvre depuis le pied de page, sans revendiquer de conformité, et mène au signalement", async () => {
        app = mountApp();
        app.click(tid("footer-accessibility"));
        await settle();
        expect(app.win.location.search).toBe("?view=accessibility");
        expect(app.text(tid("accessibility-status"))).toContain("Non auditée");
        expect(app.$$(`${tid("accessibility-limits")} li`)).toHaveLength(4);
        app.click(tid("accessibility-report"));
        expect(app.$("#reportDialog").hasAttribute("open")).toBe(true);
    });

    it("existe en anglais", () => {
        app = mountApp({ path: "?view=accessibility&lang=en" });
        expect(app.text("#accessibilityView h2")).toBe("Accessibility statement");
        expect(app.text(tid("accessibility-status"))).toContain("Not audited");
    });
});
