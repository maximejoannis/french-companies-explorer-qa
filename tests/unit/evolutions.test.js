import { describe, expect, it, vi } from "vitest";
import { buildReport, issueUrl, publicUrl } from "../../src/core/bug-report.js";
import { EXERCISES, sanitizeExercises } from "../../src/core/exercises.js";
import { restoreFavorites } from "../../src/core/favorites-undo.js";
import { buildSeries, niceTicks, toIndex } from "../../src/core/finance-series.js";
import { createTranslator } from "../../src/core/i18n.js";
import { en } from "../../src/locales/en.js";
import { fr } from "../../src/locales/fr.js";
import { createDom } from "../../src/ui/dom.js";
import { createUndoBar } from "../../src/ui/undo-bar.js";

const t = createTranslator({ fr }, "fr");

describe("exercices QA (US-63)", () => {
    it("a tous ses textes en français et en anglais", () => {
        for (const e of EXERCISES) {
            const keys = ["title", "goal", "question", "hint", ...Array.from({ length: e.steps }, (_, i) => `step${i + 1}`)];
            for (const key of keys) for (const dict of [fr, en]) expect(dict[`exercise.${e.id}.${key}`], `${e.id}.${key}`).toBeTruthy();
        }
    });

    it("fixe tout le réglage du Labo QA dans chaque lien", () => {
        for (const e of EXERCISES) {
            const params = new URLSearchParams(e.link.slice(3));
            expect(params.get("qa")).toBe("1");
            for (const key of ["qaScenario", "qaLatency", "qaStorage"]) expect(params.has(key), `${e.id} ${key}`).toBe(true);
        }
    });

    it("ignore les identifiants inconnus relus du stockage", () => {
        expect(sanitizeExercises(["csv", "x", 3, "csv", "nominal"])).toEqual(["nominal", "csv"]);
        expect(sanitizeExercises("csv")).toEqual([]);
    });
});

describe("ticket d'anomalie (US-64)", () => {
    const env = { version: "2.2.0", date: "2026-12-27", browser: "Test", viewport: "800 × 600", lang: "fr", scenario: "", lastError: "" };
    const fields = { title: "Titre", severity: "major", steps: "", expected: "Oui", actual: "Non" };

    it("retire de l'URL le dirigeant et la position", () => {
        const { url, removed } = publicUrl("https://x.test/?q=paris&person=DUPONT&firstNames=Jean&lat=48.85&lon=2.35&place=Paris&cp=75001");
        expect(url).toBe("https://x.test/?q=paris&cp=75001");
        expect(removed).toEqual(["person", "firstNames", "lat", "lon", "place"]);
    });

    it("rédige le ticket et signale les paramètres retirés", () => {
        const body = buildReport(fields, { ...env, href: "https://x.test/?person=DUPONT", scenario: "429", lastError: "Trop de requêtes" }, t);
        expect(body).toContain("**Gravité** : Majeure");
        expect(body).toContain("## Étapes pour reproduire\n\nÀ compléter");
        expect(body).toContain("## Résultat attendu\n\nOui");
        expect(body).toContain(": person");
        expect(body).toContain("429");
        expect(body).toContain("Trop de requêtes");
        expect(body).not.toContain("DUPONT");
    });

    it("omet les lignes sans objet et ramène une gravité inconnue à « Mineure »", () => {
        const body = buildReport({ ...fields, severity: "x" }, { ...env, href: "https://x.test/" }, t);
        expect(body).toContain("Mineure");
        expect(body).not.toContain("Labo QA");
        expect(body).not.toContain("retirés");
    });

    it("encode le titre et le corps pour GitHub", () => {
        const url = new URL(issueUrl("https://github.com/o/r/issues", "a & b", "l1\nl2 #3"));
        expect(url.pathname).toBe("/o/r/issues/new");
        expect(url.searchParams.get("title")).toBe("a & b");
        expect(url.searchParams.get("body")).toBe("l1\nl2 #3");
    });
});

describe("restauration de favoris (US-65)", () => {
    const f = (siren, extra = {}) => ({ siren, ...extra });
    it("remet chaque favori à sa place avec ses notes et garde les ajouts récents", () => {
        const state = { favorites: [f("1"), f("4"), f("5")], favoriteMeta: { 5: { note: "n5", tags: [] } } };
        const removed = [
            { favorite: f("2"), index: 1 },
            { favorite: f("3"), index: 2 }
        ];
        const r = restoreFavorites(state, removed, { 2: { note: "n2", tags: ["a"] }, 9: { note: "autre", tags: [] } }, 100);
        expect(r.favorites.map(x => x.siren)).toEqual(["1", "2", "3", "4", "5"]);
        expect(r.favoriteMeta).toEqual({ 5: { note: "n5", tags: [] }, 2: { note: "n2", tags: ["a"] } });
        expect(r.restored).toBe(2);
    });
    it("remplace le favori rajouté entre-temps et respecte la limite", () => {
        expect(restoreFavorites({ favorites: [f("1")], favoriteMeta: {} }, [{ favorite: f("1", { old: true }), index: 0 }], {}, 1).favorites).toEqual([
            f("1", { old: true })
        ]);
        const full = restoreFavorites({ favorites: [f("1")], favoriteMeta: {} }, [{ favorite: f("2"), index: 0 }], { 2: { note: "n", tags: [] } }, 1);
        expect(full).toEqual({ favorites: [f("1")], favoriteMeta: {}, restored: 0 });
    });
});

describe("barre d'annulation (US-65)", () => {
    it("s'arrête au survol et au focus, puis disparaît", () => {
        vi.useFakeTimers();
        const { h } = createDom(document);
        const message = h("span");
        const button = h("button");
        const bar = h("div", { class: "hidden" }, message, button);
        const undo = vi.fn();
        const ui = createUndoBar({
            bar,
            message,
            button,
            timers: { setTimeout, clearTimeout },
            duration: 1000,
            focusAfter: () => {}
        });
        ui.show("Retiré", undo);
        bar.dispatchEvent(new Event("mouseenter"));
        vi.advanceTimersByTime(5000);
        expect(bar.classList.contains("hidden")).toBe(false);
        bar.dispatchEvent(new Event("mouseleave"));
        vi.advanceTimersByTime(1001);
        expect(bar.classList.contains("hidden")).toBe(true);
        button.click();
        expect(undo).not.toHaveBeenCalled();
        vi.useRealTimers();
    });
});

describe("séries financières (US-67)", () => {
    const y = (year, revenue, netIncome) => ({ year, revenue, netIncome, revenueChange: null });
    const companies = [
        { siren: "1", name: "A", finances: [y(2021, 100, -5), y(2022, 150, null)] },
        { siren: "2", name: "B", finances: [y(2022, 2000, 10), y(2023, 1000, 20)] },
        { siren: "3", name: "C", finances: [] }
    ];
    it("aligne les exercices et laisse vides les années absentes", () => {
        expect(buildSeries(companies, "revenue")).toEqual({
            years: [2021, 2022, 2023],
            series: [
                { siren: "1", name: "A", values: [100, 150, null] },
                { siren: "2", name: "B", values: [null, 2000, 1000] },
                { siren: "3", name: "C", values: [null, null, null] }
            ]
        });
        expect(buildSeries(companies, "netIncome").series[0].values).toEqual([-5, null, null]);
    });
    it("calcule l'indice 100 à la première année commune", () => {
        const r = toIndex(buildSeries(companies, "revenue"));
        expect(r.baseYear).toBe(2022);
        expect(r.set.series[0].values[1]).toBe(100);
        expect(r.set.series[0].values[0]).toBeCloseTo(66.67, 1);
        expect(r.set.series[1].values).toEqual([null, 100, 50]);
        expect(toIndex(buildSeries([companies[0], companies[2]], "revenue"))).toBeNull();
        expect(toIndex(buildSeries([{ ...companies[0], finances: [y(2020, 1, 1)] }, companies[1]], "revenue"))).toBeNull();
    });
    it("choisit des graduations rondes, zéro compris", () => {
        expect(niceTicks([820000, 905000])).toEqual([0, 500000, 1000000]);
        expect(niceTicks([-12000, 52000])).toEqual([-20000, 0, 20000, 40000, 60000]);
        expect(niceTicks([0])).toEqual([0, 0.5, 1]);
        expect(niceTicks([-100])).toEqual([-100, -50, 0]);
    });
});
