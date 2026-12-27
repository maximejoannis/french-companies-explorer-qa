// @ts-check
import { formatEuro } from "../core/finances.js";
import { buildSeries, toIndex } from "../core/finance-series.js";
import { isAbortError } from "../services/http.js";
import { lineChart } from "./line-chart.js";
import { displayName } from "./render.js";

/**
 * Évolution financière des entreprises comparées (US-67) : un graphique par grandeur, jamais deux échelles sur le même.
 * @param {import("./app-context.js").AppContext} ctx
 */
export function createFinanceEvolution(ctx) {
    const { dom } = ctx;
    const { h, replace } = dom;
    const root = h("section", { class: "finance-evolution", "data-testid": "finance-evolution", tabindex: "-1" });
    /** @type {AbortController|null} */
    let controller = null;
    /** @type {any[]} */
    let items = [];
    /** @type {Record<string, number>} */
    let slots = {};
    let open = false;
    let loading = false;
    let indexed = false;
    let error = "";

    /** Une entreprise garde sa couleur quand l'ordre change ou qu'une autre est retirée. */
    function assignSlots() {
        /** @type {Record<string, number>} */
        const next = {};
        for (const c of items) if (c.siren in slots) next[c.siren] = slots[c.siren];
        for (const c of items) if (!(c.siren in next)) next[c.siren] = [0, 1, 2].find(n => !Object.values(next).includes(n)) ?? 0;
        slots = next;
    }

    async function load() {
        controller?.abort();
        controller = new AbortController();
        const mine = controller;
        open = true;
        loading = true;
        error = "";
        ctx.announce(ctx.t("evolution.loading"));
        draw();
        try {
            for (const c of items) {
                if (ctx.companyFromCache(c.siren)) continue;
                const company = await ctx.api.getBySiren(c.siren, mine.signal);
                if (mine !== controller) return;
                if (company) ctx.cacheCompanies([company]);
            }
        } catch (e) {
            if (isAbortError(e) || mine !== controller) return;
            error = ctx.errorMessage(e);
        }
        loading = false;
        draw();
        if (!error) ctx.announce(ctx.t("evolution.loaded"));
    }

    /** @param {"revenue"|"netIncome"} metric @param {any[]} companies */
    function chart(metric, companies) {
        const t = ctx.t;
        const locale = ctx.locale();
        const amounts = buildSeries(companies, metric);
        const title = t(`evolution.${metric}`);
        if (!amounts.years.length) return h("p", { class: "muted" }, `${title} : ${t("evolution.noData")}`);
        const index = indexed && metric === "revenue" ? toIndex(amounts) : null;
        const compact = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1, style: "currency", currency: "EUR" });
        const plain = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
        /** @param {number} v */
        const euro = v => formatEuro(v, locale);
        return lineChart(dom, {
            id: metric,
            title: index ? `${title} — ${t("evolution.indexTitle", { year: index.baseYear })}` : title,
            slots,
            set: index ? index.set : amounts,
            table: amounts,
            axisFormat: v => (index ? plain.format(v) : compact.format(v)),
            format: v => (index ? plain.format(v) : euro(v)),
            tableFormat: euro,
            missing: t("evolution.missing"),
            yearLabel: t("evolution.year"),
            tableLabel: t("evolution.table"),
            hoverHint: t("evolution.hover")
        });
    }

    function content() {
        const t = ctx.t;
        if (loading) return [h("p", { class: "muted", role: "status" }, t("evolution.loading"))];
        if (error)
            return [
                h("p", { role: "alert", "data-testid": "evolution-error" }, error),
                h("button", { type: "button", class: "button secondary", "data-testid": "evolution-retry", onclick: load }, t("common.retry"))
            ];
        const companies = items.map(c => ({
            siren: c.siren,
            name: displayName(ctx, c),
            finances: ctx.companyFromCache(c.siren)?.finances || []
        }));
        const longest = Math.max(...companies.map(c => c.finances.length));
        if (!longest) return [h("p", { "data-testid": "evolution-empty" }, t("evolution.empty"))];
        const canIndex = toIndex(buildSeries(companies, "revenue")) !== null;
        return [
            longest < 2 ? h("p", { class: "warning", "data-testid": "evolution-single-year" }, t("evolution.singleYear")) : null,
            longest > 1 && canIndex
                ? h(
                      "label",
                      { class: "inline-check" },
                      h("input", {
                          type: "checkbox",
                          checked: indexed,
                          "data-testid": "evolution-index",
                          onchange: (/** @type {Event} */ event) => {
                              indexed = /** @type {HTMLInputElement} */ (event.target).checked;
                              draw();
                              /** @type {HTMLElement|null} */ (root.querySelector("[data-testid=evolution-index]"))?.focus();
                          }
                      }),
                      h("span", {}, t("evolution.index"))
                  )
                : null,
            chart("revenue", companies),
            chart("netIncome", companies)
        ];
    }

    function draw() {
        const t = ctx.t;
        replace(
            root,
            h("h3", { "aria-level": "2" }, t("evolution.title")),
            ...(open
                ? content()
                : [h("button", { type: "button", class: "button secondary", "data-testid": "evolution-show", onclick: load }, t("evolution.show"))])
        );
    }

    return {
        /** @param {any[]} nextItems entreprises comparées (instantanés) */
        section(nextItems) {
            items = nextItems;
            assignSlots();
            // Entreprise ajoutée depuis l'affichage : on complète sans redemander de clic.
            if (open && !loading && !error && items.some(c => !ctx.companyFromCache(c.siren))) load();
            else draw();
            return root;
        }
    };
}
