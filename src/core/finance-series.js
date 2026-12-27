// @ts-check
/**
 * Séries financières comparables de plusieurs entreprises (US-67).
 * @typedef {{ siren: string, name: string, values: (number|null)[] }} Series
 * @typedef {{ years: number[], series: Series[] }} SeriesSet
 */

/**
 * @param {{ siren: string, name: string, finances: import("./finances.js").FinanceYear[] }[]} companies
 * @param {"revenue"|"netIncome"} metric
 * @returns {SeriesSet}
 */
export function buildSeries(companies, metric) {
    const known = companies.flatMap(c => c.finances.filter(f => f[metric] !== null).map(f => f.year));
    const years = [...new Set(known)].sort((a, b) => a - b);
    return {
        years,
        series: companies.map(c => ({
            siren: c.siren,
            name: c.name,
            values: years.map(year => c.finances.find(f => f.year === year)?.[metric] ?? null)
        }))
    };
}

/**
 * Indice 100 à la première année où toutes les entreprises qui ont des données ont une valeur positive.
 * Permet de comparer des évolutions quand les montants n'ont pas le même ordre de grandeur.
 * @param {SeriesSet} set
 * @returns {{ baseYear: number, set: SeriesSet }|null} null si aucune année commune
 */
export function toIndex(set) {
    const filled = set.series.filter(s => s.values.some(v => v !== null));
    const base = set.years.findIndex((_, i) => filled.every(s => (s.values[i] ?? 0) > 0));
    if (base < 0 || filled.length < 2) return null;
    return {
        baseYear: set.years[base],
        set: {
            years: set.years,
            series: set.series.map(s => ({ ...s, values: s.values.map(v => (v === null ? null : (v / Number(s.values[base])) * 100)) }))
        }
    };
}

/**
 * Graduations « rondes » couvrant les valeurs, zéro compris.
 * @param {number[]} values
 * @returns {number[]}
 */
export function niceTicks(values) {
    const min = Math.min(0, ...values);
    // Toutes les valeurs à zéro : une échelle de 0 à 1 évite une hauteur nulle.
    const max = Math.max(0, ...values) || (min ? 0 : 1);
    const raw = (max - min) / 4;
    const power = 10 ** Math.floor(Math.log10(raw));
    const step = (raw / power <= 1 ? 1 : raw / power <= 2 ? 2 : raw / power <= 5 ? 5 : 10) * power;
    const ticks = [];
    for (let i = Math.floor(min / step); i <= Math.ceil(max / step); i += 1) ticks.push(i * step);
    return ticks;
}
