import { afterEach, describe, expect, it } from "vitest";
import { fixtureTransport, mountApp, settle, until } from "./harness.js";

let app;
afterEach(async () => {
    await settle(5);
    app?.close();
    app = null;
});
const sirens = () => (app.stored("favorites") || []).map(f => f.siren);
const check = (sel, checked) => {
    app.$(sel).checked = checked;
    app.$(sel).dispatchEvent(new app.win.Event("change", { bubbles: true }));
};
const tid = id => `[data-testid=${id}]`;

describe("réponse de l'API (US-62)", () => {
    it("charge le JSON au clic, le copie et n'enregistre rien", async () => {
        app = mountApp({ path: "?view=detail&siren=900000001", clipboard: true });
        await settle();
        const before = app.calls.length;
        expect(app.$(tid("raw-json"))).toBeNull();
        app.click(tid("raw-load"));
        await settle();
        expect(app.calls.length).toBe(before + 1);
        expect(app.$(tid("raw-url")).href).toBe(app.calls.at(-1));
        expect(JSON.parse(app.$(tid("raw-json")).textContent).results[0].nom_complet).toBe("BOULANGERIE DES TESTS");
        app.click(tid("raw-copy"));
        await settle();
        expect(JSON.parse(app.win.__clipboard.at(-1)).results).toHaveLength(1);
        expect(app.text("#toast")).toBe("JSON copié.");
        const stored = Object.values(app.win.localStorage).join(" ");
        expect(stored).not.toContain("nom_complet");
        app.click("#detailFav");
        expect(app.$(tid("raw-json"))).not.toBeNull();
        app.click(tid("raw-hide"));
        expect(app.$(tid("raw-json"))).toBeNull();
    });

    it("affiche l'erreur puis permet de réessayer", async () => {
        let fail = false;
        const { transport } = fixtureTransport(() => (fail ? { status: 400, body: {} } : null));
        app = mountApp({ path: "?view=detail&siren=900000001", transport });
        await settle();
        fail = true;
        app.click(tid("raw-load"));
        await settle();
        expect(app.text(tid("raw-error"))).toContain("400");
        fail = false;
        app.click(tid("raw-load"));
        await settle();
        expect(app.$(tid("raw-json"))).not.toBeNull();
    });
});

describe("exercices QA (US-63)", () => {
    it("suit l'avancement, l'affiche dans Confidentialité et permet de l'effacer", async () => {
        app = mountApp({ path: "?view=home" });
        app.click(tid("nav-exercises"));
        await settle();
        expect(app.win.location.search).toBe("?view=exercises");
        expect(app.$$("#exercisesList article")).toHaveLength(8);
        expect(app.text("#exercisesStatus")).toBe("0 sur 8 terminés");
        check(`${tid("exercise-csv")} ${tid("exercise-done")}`, true);
        expect(app.text("#exercisesStatus")).toBe("1 sur 8 terminés");
        expect(app.stored("exercises")).toEqual(["csv"]);
        app.click(tid("footer-privacy"));
        await settle();
        expect(app.text(tid("privacy-count-exercises"))).toBe("1");
        app.click(tid("privacy-erase-exercises"));
        expect(app.stored("exercises")).toEqual([]);
        app.click(tid("nav-exercises"));
        await settle();
        expect(app.$(`${tid("exercise-csv")} ${tid("exercise-done")}`).checked).toBe(false);
    });

    it("relit l'avancement et traduit la page", async () => {
        app = mountApp({ path: "?view=exercises&lang=en", storage: { "fce:v2:exercises": '["nominal","inconnu"]' } });
        await settle();
        expect(app.text("#exercisesStatus")).toBe("1 of 8 done");
        expect(app.text(tid("exercise-nominal"))).toContain("The nominal path");
    });
});

describe("ticket d'anomalie (US-64)", () => {
    it("exige un titre, préremplit l'environnement et retire les données personnelles de l'URL", async () => {
        app = mountApp({ path: "?q=paris&person=TESTEUR&qa=1&qaScenario=fixtures", clipboard: true });
        await settle();
        app.click(tid("report-open"));
        expect(app.$("#reportDialog").hasAttribute("open")).toBe(true);
        app.click(tid("report-copy"));
        expect(app.visible("#reportError")).toBe(true);
        expect(app.win.__clipboard).toHaveLength(0);
        app.type("#reportTitle", "Compteur faux");
        app.type("#reportSteps", "1. Chercher paris");
        app.click(tid("report-copy"));
        await settle();
        const text = app.win.__clipboard.at(-1);
        expect(text).toMatch(/^# Compteur faux\n/);
        expect(text).toContain("1. Chercher paris");
        expect(text).toContain("fixtures");
        expect(text).not.toContain("TESTEUR");
        const link = new URL(app.$(tid("report-github")).href);
        expect(link.pathname).toBe("/maximejoannis/french-companies-explorer-qa/issues/new");
        expect(link.searchParams.get("title")).toBe("Compteur faux");
        expect(link.searchParams.get("body")).not.toContain("TESTEUR");
        expect(app.visible("#reportError")).toBe(false);
    });
});

describe("annuler une suppression (US-65)", () => {
    async function withFavorites() {
        app = mountApp({ path: "?q=*" });
        await settle();
        for (const s of ["900000001", "900000019", "900000027"]) app.click(`${tid(`company-card-${s}`)} [data-fav]`);
        app.click("#mainNav [data-route=favorites]");
        await settle();
        const card = tid("favorite-card-900000019");
        app.type(`${card} ${tid("favorite-note")}`, "à relancer");
        app.click(`${card} ${tid("favorite-save-meta")}`);
    }

    it("restaure un favori à sa place, avec sa note", async () => {
        await withFavorites();
        const before = app.stored("favorites");
        app.click('[data-remove="900000019"]');
        expect(app.text("#toast")).toBe("Retiré des favoris.");
        expect(app.visible("#undoBar")).toBe(true);
        expect(sirens()).toEqual(["900000001", "900000027"]);
        app.click(tid("undo-button"));
        expect(app.stored("favorites")).toEqual(before);
        expect(app.stored("favorite-meta")["900000019"].note).toBe("à relancer");
        expect(app.visible("#undoBar")).toBe(false);
        expect(app.$("[data-testid=favorite-card-900000019]")).not.toBeNull();
    });

    it("restaure « Tout supprimer »", async () => {
        await withFavorites();
        app.click("#clearFavoritesBtn");
        expect(sirens()).toEqual([]);
        expect(app.text("#toast")).toBe("Favoris supprimés.");
        expect(app.text("#undoMessage")).toBe("3 favoris retirés.");
        app.click(tid("undo-button"));
        expect(sirens()).toEqual(["900000001", "900000019", "900000027"]);
        expect(app.stored("favorite-meta")["900000019"].note).toBe("à relancer");
    });

    it("ne propose rien quand la liste est déjà vide", () => {
        app = mountApp({ path: "?view=favorites" });
        app.click("#clearFavoritesBtn");
        expect(app.visible("#undoBar")).toBe(false);
    });

    it("oublie la copie après un effacement dans Confidentialité", async () => {
        await withFavorites();
        app.click('[data-remove="900000019"]');
        app.click(tid("footer-privacy"));
        await settle();
        expect(app.visible("#undoBar")).toBe(true);
        app.click(tid("privacy-erase-favorites"));
        expect(app.visible("#undoBar")).toBe(false);
        app.click(tid("undo-button"));
        expect(sirens()).toEqual([]);
    });
});

describe("évolution financière (US-67)", () => {
    const points = id => app.$$(`${tid(`finance-chart-${id}`)} .line-marker`).length;

    it("affiche un graphique et un tableau par grandeur", async () => {
        app = mountApp({ path: "?view=compare&sirens=900000001,900000019" });
        await settle();
        expect(app.$(tid("finance-chart-revenue"))).toBeNull();
        app.click(tid("evolution-show"));
        await settle();
        expect(points("revenue")).toBe(5);
        expect(points("netIncome")).toBe(5);
        const rows = app.$$(`${tid("finance-table-revenue")} tbody tr`);
        expect(rows).toHaveLength(3);
        expect(rows[0].textContent).toContain("Non publié");
        expect(rows[2].textContent.replace(/\s/g, " ")).toContain("13 900 000 €");
        check(tid("evolution-index"), true);
        expect(app.text(".finance-evolution")).toContain("indice 100 en 2022");
        expect(app.$$(`${tid("finance-table-revenue")} tbody tr`)[2].textContent.replace(/\s/g, " ")).toContain("13 900 000 €");
    });

    it("lit les valeurs de l'exercice survolé", async () => {
        app = mountApp({ path: "?view=compare&sirens=900000001,900000019" });
        await settle();
        app.click(tid("evolution-show"));
        await settle();
        const chart = app.$(tid("finance-chart-revenue"));
        const readout = () => app.text(tid("finance-readout-revenue"));
        const hint = readout();
        chart.getBoundingClientRect = () => ({ left: 0, width: 640 });
        chart.dispatchEvent(new app.win.MouseEvent("pointermove", { clientX: 90 }));
        expect(readout()).toBe("2021 — BOULANGERIE DES TESTS : 820 000 € · HOLDING ASSERTION : Non publié");
        chart.dispatchEvent(new app.win.MouseEvent("pointerleave"));
        expect(readout()).toBe(hint);
    });

    it("garde la couleur de chaque entreprise quand l'ordre change", async () => {
        app = mountApp({ path: "?view=compare&sirens=900000001,900000019" });
        await settle();
        app.click(tid("evolution-show"));
        await settle();
        const color = s => app.$(`${tid("finance-chart-revenue")} [data-series="${s}"] .line-path`).getAttribute("class");
        const before = color("900000019");
        app.click(`${tid("compare-panel-900000019")} ${tid("compare-move-left")}`);
        expect(color("900000019")).toBe(before);
        expect(color("900000001")).not.toBe(before);
    });

    it("prévient quand un seul exercice est publié, ou aucun", async () => {
        app = mountApp({ path: "?view=compare&sirens=900000050,900000035" });
        await settle();
        app.click(tid("evolution-show"));
        await settle();
        expect(app.$(tid("evolution-single-year"))).not.toBeNull();
        app.close();
        app = mountApp({ path: "?view=compare&sirens=900000027,900000043" });
        await settle();
        app.click(tid("evolution-show"));
        await settle();
        expect(app.text(tid("evolution-empty"))).toContain("Aucune donnée financière");
    });

    it("affiche l'erreur de l'API et permet de réessayer", async () => {
        let fail = true;
        const { transport } = fixtureTransport(() => (fail ? { status: 400, body: {} } : null));
        const snap = s => ({ siren: s, name: s, labels: [] });
        app = mountApp({ path: "?view=compare", transport, storage: { "fce:v2:compare": JSON.stringify([snap("900000001"), snap("900000019")]) } });
        await settle();
        app.click(tid("evolution-show"));
        await settle();
        expect(app.text(tid("evolution-error"))).toContain("400");
        fail = false;
        app.click(tid("evolution-retry"));
        await until(() => points("revenue") === 5);
    });
});

describe("sélection de plusieurs résultats (US-68)", () => {
    it("ajoute la sélection aux favoris et résume le résultat", async () => {
        app = mountApp({ path: "?q=*" });
        await settle();
        app.click(`${tid("company-card-900000001")} [data-fav]`);
        expect(app.$(tid("selection-add")).disabled).toBe(true);
        check(tid("select-900000001"), true);
        check(tid("select-900000019"), true);
        expect(app.text("#selectionCount")).toBe("2 sélectionnées");
        expect(app.$("#selectAll").indeterminate).toBe(true);
        app.click(tid("selection-add"));
        expect(sirens()).toEqual(["900000001", "900000019"]);
        expect(app.text("#toast")).toBe("1 ajoutée aux favoris. 1 déjà présente.");
        expect(app.text("#selectionCount")).toBe("0 sélectionnée");
    });

    it("« Tout sélectionner » suit le filtre local et garde la sélection masquée", async () => {
        app = mountApp({ path: "?q=*" });
        await settle();
        app.type("#localFilterInput", "holding");
        check("#selectAll", true);
        expect(app.text("#selectionCount")).toBe("1 sélectionnée");
        app.type("#localFilterInput", "playwright");
        expect(app.text("#selectionCount")).toBe("1 sélectionnée (dont 1 masquée par le filtre)");
        app.click(tid("selection-clear"));
        expect(app.text("#selectionCount")).toBe("0 sélectionnée");
    });

    it("respecte la limite de 100 favoris", async () => {
        const favs = Array.from({ length: 99 }, (_, i) => ({ siren: String(100000000 + i), name: `F${i}` }));
        app = mountApp({ path: "?q=*", storage: { "fce:v2:favorites": JSON.stringify(favs) } });
        await settle();
        for (const s of ["900000001", "900000019", "900000027"]) check(tid(`select-${s}`), true);
        app.click(tid("selection-add"));
        expect(sirens()).toHaveLength(100);
        expect(app.text("#toast")).toBe("1 ajoutée aux favoris. 2 refusées : limite de 100 favoris.");
    });

    it("fonctionne en tableau, toujours sur 6 colonnes, et se vide à la recherche suivante", async () => {
        app = mountApp({ path: "?q=*" });
        await settle();
        check(tid("select-900000001"), true);
        app.click(tid("view-toggle"));
        expect(app.$$("#resultsTable thead th")).toHaveLength(6);
        expect(app.$(tid("select-900000001")).checked).toBe(true);
        app.type("#queryInput", "paris");
        app.submit("#searchForm");
        await settle();
        expect(app.text("#selectionCount")).toBe("0 sélectionnée");
        expect(app.$(tid("select-900000001")).checked).toBe(false);
    });
});
