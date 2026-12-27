// @ts-check
import { niceTicks } from "../core/finance-series.js";

const WIDTH = 640;
const HEIGHT = 260;
const LEFT = 78;
const RIGHT = 150;
const TOP = 14;
const BOTTOM = 30;
const LABEL_GAP = 15;

/** @param {string} name */
const shorten = name => (name.length > 18 ? `${name.slice(0, 17)}…` : name);

/**
 * Courbes par entreprise : couleur et forme de point propres à chaque série, étiquette en bout de ligne,
 * repère vertical avec lecture des valeurs au survol, tableau équivalent.
 * @param {import("./dom.js").Dom} dom
 * @param {{ id: string, title: string, slots: Record<string, number>, set: import("../core/finance-series.js").SeriesSet, table: import("../core/finance-series.js").SeriesSet, axisFormat: (v: number) => string, format: (v: number) => string, tableFormat: (v: number) => string, missing: string, yearLabel: string, tableLabel: string, hoverHint: string }} spec
 */
export function lineChart(dom, spec) {
    const { h, svg } = dom;
    const { years, series } = spec.set;
    const ticks = niceTicks(series.flatMap(s => s.values.filter(v => v !== null)).map(Number));
    const [low, high] = [ticks[0], ticks[ticks.length - 1]];
    const span = years[years.length - 1] - years[0];
    /** @param {number} year */
    const x = year => (span ? LEFT + 10 + ((year - years[0]) / span) * (WIDTH - LEFT - RIGHT - 20) : (LEFT + WIDTH - RIGHT) / 2);
    /** @param {number} value */
    const y = value => TOP + ((high - value) / (high - low)) * (HEIGHT - TOP - BOTTOM);

    /** @param {number} index place de l'entreprise (0 à 2), stable même si l'ordre change @param {number} cx @param {number} cy */
    function marker(index, cx, cy) {
        const cls = `line-marker series-${index + 1}`;
        if (index === 1) return svg("rect", { x: cx - 4.5, y: cy - 4.5, width: 9, height: 9, class: cls });
        if (index === 2) return svg("path", { d: `M${cx} ${cy - 6}L${cx + 6} ${cy + 5}H${cx - 6}Z`, class: cls });
        return svg("circle", { cx, cy, r: 5, class: cls });
    }

    const marks = series.map(s => {
        const index = spec.slots[s.siren];
        let path = "";
        let pen = "M";
        const points = s.values.flatMap((value, i) => {
            if (value === null) {
                pen = "M";
                return [];
            }
            path += `${pen}${x(years[i]).toFixed(1)} ${y(value).toFixed(1)}`;
            pen = "L";
            return [marker(index, x(years[i]), y(value))];
        });
        return svg("g", { "data-series": s.siren }, path ? svg("path", { d: path, class: `line-path series-${index + 1}` }) : null, ...points);
    });

    // Étiquettes en bout de ligne, écartées pour ne jamais se chevaucher.
    const ends = series
        .map(s => {
            const last = s.values.findLastIndex(v => v !== null);
            return last < 0 ? null : { name: s.name, py: y(Number(s.values[last])) };
        })
        .filter(e => e !== null)
        .sort((a, b) => a.py - b.py);
    ends.forEach((end, i) => {
        if (i) end.py = Math.max(end.py, ends[i - 1].py + LABEL_GAP);
    });
    // Si la dernière dépasse le bas du graphique, seules celles qui se touchent remontent.
    let floor = HEIGHT - BOTTOM;
    for (const end of [...ends].reverse()) {
        end.py = Math.min(end.py, floor);
        floor = end.py - LABEL_GAP;
    }
    const labels = ends.map(e => svg("text", { x: WIDTH - RIGHT + 10, y: e.py + 4, class: "line-label" }, shorten(e.name)));

    const cursor = svg("line", { y1: TOP, y2: HEIGHT - BOTTOM, x1: 0, x2: 0, class: "line-cursor hidden" });
    const titleId = `line-${spec.id}-title`;
    const graphic = svg(
        "svg",
        { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: "img", "aria-labelledby": titleId, class: "line-chart", "data-testid": `finance-chart-${spec.id}` },
        svg("title", { id: titleId }, `${spec.title}. ${spec.tableLabel}.`),
        ...ticks.map(v =>
            svg(
                "g",
                { "aria-hidden": "true" },
                svg("line", { x1: LEFT, x2: WIDTH - RIGHT, y1: y(v), y2: y(v), class: v === 0 ? "axis axis-zero" : "axis" }),
                svg("text", { x: LEFT - 8, y: y(v) + 4, "text-anchor": "end", class: "bar-label" }, spec.axisFormat(v))
            )
        ),
        ...years.map(year => svg("text", { x: x(year), y: HEIGHT - 8, "text-anchor": "middle", class: "bar-label" }, String(year))),
        cursor,
        ...marks,
        ...labels
    );

    const legend = h(
        "ul",
        { class: "line-legend" },
        ...series.map(s =>
            h("li", {}, svg("svg", { viewBox: "0 0 14 14", "aria-hidden": "true", class: "legend-key" }, marker(spec.slots[s.siren], 7, 7)), ` ${s.name}`)
        )
    );
    const readout = h("p", { class: "muted small line-readout", "data-testid": `finance-readout-${spec.id}` }, spec.hoverHint);
    graphic.addEventListener("pointermove", event => {
        const box = graphic.getBoundingClientRect();
        if (!box.width) return;
        const { clientX } = /** @type {PointerEvent} */ (event);
        const px = ((clientX - box.left) / box.width) * WIDTH;
        const i = years.reduce((best, year, n) => (Math.abs(x(year) - px) < Math.abs(x(years[best]) - px) ? n : best), 0);
        cursor.setAttribute("x1", String(x(years[i])));
        cursor.setAttribute("x2", String(x(years[i])));
        cursor.classList.remove("hidden");
        readout.textContent = `${years[i]} — ${series.map(s => `${s.name} : ${s.values[i] === null ? spec.missing : spec.format(Number(s.values[i]))}`).join(" · ")}`;
    });
    graphic.addEventListener("pointerleave", () => {
        cursor.classList.add("hidden");
        readout.textContent = spec.hoverHint;
    });

    const table = h(
        "details",
        { class: "chart-table" },
        h("summary", {}, spec.tableLabel),
        h(
            "div",
            { class: "table-scroll", role: "region", tabindex: "0", "aria-label": spec.title },
            h(
                "table",
                { "data-testid": `finance-table-${spec.id}` },
                h("caption", { class: "sr-only" }, spec.title),
                h("thead", {}, h("tr", {}, h("th", { scope: "col" }, spec.yearLabel), ...series.map(s => h("th", { scope: "col" }, s.name)))),
                h(
                    "tbody",
                    {},
                    ...spec.table.years.map((year, i) =>
                        h(
                            "tr",
                            {},
                            h("th", { scope: "row" }, String(year)),
                            ...spec.table.series.map(s => h("td", {}, s.values[i] === null ? spec.missing : spec.tableFormat(Number(s.values[i]))))
                        )
                    )
                )
            )
        )
    );
    return h(
        "figure",
        { class: "chart panel" },
        h("figcaption", { class: "chart-title" }, spec.title),
        legend,
        h("div", { class: "chart-scroll" }, graphic),
        readout,
        table
    );
}
