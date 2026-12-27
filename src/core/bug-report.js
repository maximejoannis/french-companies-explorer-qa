// @ts-check
/**
 * Ticket d'anomalie prérempli (US-64), au format Markdown.
 * Les tickets GitHub sont publics : les paramètres d'URL qui désignent une personne ou une position sont retirés.
 */

export const SEVERITIES = Object.freeze(["blocking", "major", "minor", "cosmetic"]);

const PRIVATE_PARAMS = ["person", "firstNames", "lat", "lon", "place"];

/**
 * @param {string} href
 * @returns {{ url: string, removed: string[] }}
 */
export function publicUrl(href) {
    const url = new URL(href);
    const removed = PRIVATE_PARAMS.filter(name => url.searchParams.has(name));
    for (const name of removed) url.searchParams.delete(name);
    return { url: url.href, removed };
}

/**
 * @typedef {{ title: string, severity: string, steps: string, expected: string, actual: string }} ReportFields
 * @typedef {{ version: string, href: string, date: string, browser: string, viewport: string, lang: string, scenario: string, lastError: string }} ReportEnvironment
 */

/**
 * @param {ReportFields} fields
 * @param {ReportEnvironment} env
 * @param {(key: string, vars?: Record<string, unknown>) => string} t
 */
export function buildReport(fields, env, t) {
    const { url, removed } = publicUrl(env.href);
    /** @param {string} key @param {string} value */
    const section = (key, value) => `## ${t(key)}\n\n${value.trim() || t("report.toComplete")}\n`;
    const environment = [
        [t("report.version"), env.version],
        ["URL", url],
        removed.length ? [t("report.removed"), removed.join(", ")] : null,
        [t("report.date"), env.date],
        [t("report.browser"), env.browser],
        [t("report.viewport"), env.viewport],
        [t("report.lang"), env.lang],
        env.scenario ? [t("report.scenario"), env.scenario] : null,
        env.lastError ? [t("report.lastError"), env.lastError] : null
    ]
        .filter(line => line !== null)
        .map(([label, value]) => `- **${label}** : ${value}`)
        .join("\n");
    return [
        `**${t("report.severity")}** : ${t(`report.severity.${SEVERITIES.includes(fields.severity) ? fields.severity : "minor"}`)}\n`,
        section("report.steps", fields.steps),
        section("report.expected", fields.expected),
        section("report.actual", fields.actual),
        `## ${t("report.environment")}\n\n${environment}\n`
    ].join("\n");
}

/**
 * @param {string} issuesUrl
 * @param {string} title
 * @param {string} body
 */
export function issueUrl(issuesUrl, title, body) {
    return `${issuesUrl}/new?${new URLSearchParams({ title, body })}`;
}
