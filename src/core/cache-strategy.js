// @ts-check
/**
 * Logique pure du service worker (sw.js reste une coquille mince).
 */
import { minimizeRawCompany } from "./privacy.js";

export const API_HOSTS = Object.freeze(["recherche-entreprises.api.gouv.fr", "geo.api.gouv.fr"]);
export const API_CACHE_MAX_AGE_MS = 24 * 60 * 60 * 1000;

/**
 * Une requête est la clé de son entrée de cache : celles dont l'URL désigne une personne ou une position ne sont jamais
 * mises en cache. Les suggestions (`minimal=true`) non plus : leur réponse réduite ne permet pas d'appliquer la minimisation à coup sûr.
 * @param {URL} url
 */
function isCacheableApiUrl(url) {
    const p = url.searchParams;
    return !(p.has("nom_personne") || p.has("prenoms_personne") || p.has("lat") || p.has("long") || p.get("minimal") === "true");
}

/**
 * Clé de cache de l'interface : une navigation est enregistrée sans ses paramètres (recherche, dirigeant, position…).
 * @param {{ mode?: string, url: string }} request
 * @returns {string}
 */
export function shellCacheKey(request) {
    if (request.mode !== "navigate") return request.url;
    const url = new URL(request.url);
    return url.origin + url.pathname;
}

/**
 * @param {{ method: string, url: string }} request
 * @param {string} scopeOrigin
 * @returns {"shell"|"api"|"bypass"}
 */
export function strategyFor(request, scopeOrigin) {
    if (request.method !== "GET") return "bypass";
    let url;
    try {
        url = new URL(request.url);
    } catch {
        return "bypass";
    }
    if (url.origin === scopeOrigin) return url.pathname.endsWith("/version.json") ? "bypass" : "shell";
    if (API_HOSTS.includes(url.hostname)) return isCacheableApiUrl(url) ? "api" : "bypass";
    return "bypass";
}

/**
 * @param {number} storedAt
 * @param {number} now
 * @param {number} [maxAge]
 */
export function isFresh(storedAt, now, maxAge = API_CACHE_MAX_AGE_MS) {
    return Number.isFinite(storedAt) && now - storedAt >= 0 && now - storedAt <= maxAge;
}

/**
 * Retire les données personnelles (dirigeants, identité des personnes physiques) avant mise en cache d'une réponse API.
 * @param {any} payload
 */
export function stripPersonalData(payload) {
    if (!payload || typeof payload !== "object") return payload;
    const clone = structuredClone(payload);
    if (Array.isArray(clone.results)) clone.results = clone.results.map(minimizeRawCompany);
    return clone;
}
