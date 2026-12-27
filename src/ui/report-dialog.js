// @ts-check
import { APP_VERSION, ISSUES_URL } from "../config.js";
import { buildReport, issueUrl } from "../core/bug-report.js";
import { setHidden } from "./dom.js";

/**
 * Signalement d'anomalie (US-64) : ticket prérempli, copié ou ouvert sur GitHub. Rien n'est envoyé ni enregistré par l'application.
 * @param {import("./app-context.js").AppContext} ctx
 */
export function createReportDialog(ctx) {
    const { $ } = ctx.dom;
    const { win } = ctx;
    const dialog = /** @type {HTMLDialogElement} */ ($("#reportDialog"));
    const link = /** @type {HTMLAnchorElement} */ ($("#reportGithub"));
    /** @param {string} name */
    const value = name => /** @type {HTMLInputElement} */ ($(`#report${name}`)).value;

    function body() {
        const params = new URLSearchParams(win.location.search);
        return buildReport(
            { title: value("Title"), severity: value("Severity"), steps: value("Steps"), expected: value("Expected"), actual: value("Actual") },
            {
                version: APP_VERSION,
                href: win.location.href,
                date: ctx.clock.iso(),
                browser: win.navigator.userAgent,
                viewport: `${win.innerWidth} × ${win.innerHeight}`,
                lang: win.document.documentElement.lang,
                scenario: params.get("qa") === "1" ? params.get("qaScenario") || "none" : "",
                lastError: ctx.lastError()
            },
            ctx.t
        );
    }

    function refresh() {
        const text = body();
        $("#reportPreview").textContent = text;
        link.setAttribute("href", issueUrl(ISSUES_URL, value("Title").trim(), text));
    }

    /** @param {Event} event */
    function requireTitle(event) {
        const missing = !value("Title").trim();
        setHidden($("#reportError"), !missing);
        $("#reportTitle").setAttribute("aria-invalid", String(missing));
        if (!missing) return true;
        event.preventDefault();
        $("#reportTitle").focus();
        return false;
    }

    function open() {
        setHidden($("#reportError"), true);
        $("#reportTitle").removeAttribute("aria-invalid");
        refresh();
        dialog.showModal();
    }

    $("#reportForm").addEventListener("input", refresh);
    link.addEventListener("click", requireTitle);
    $("#reportCopy").addEventListener("click", async event => {
        if (!requireTitle(event)) return;
        const ok = await ctx.copy(`# ${value("Title").trim()}\n\n${body()}`);
        $("#reportStatus").textContent = ctx.t(ok ? "report.copied" : "share.failed");
    });
    for (const id of ["#reportOpenBtn", "#accessibilityReportBtn"]) $(id).addEventListener("click", open);

    return { open, refresh };
}
