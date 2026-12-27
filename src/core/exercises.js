// @ts-check
/**
 * Exercices QA guidés (US-63). Les textes sont dans les dictionnaires (`exercise.<id>.*`).
 * Chaque lien fixe tout le réglage du Labo QA, car la session garde celui de l'exercice précédent.
 * Aucun exercice ne donne la réponse : certains portent sur des écarts conservés volontairement.
 * @typedef {{ id: string, level: 1|2|3, steps: number, link: string }} Exercise
 */

/** @type {readonly Exercise[]} */
export const EXERCISES = Object.freeze([
    { id: "nominal", level: 1, steps: 3, link: "./?qa=1&qaLatency=0&qaStorage=normal&qaScenario=fixtures&view=search" },
    { id: "identifiers", level: 1, steps: 3, link: "./?qa=1&qaLatency=0&qaStorage=normal&qaScenario=fixtures&view=search" },
    { id: "departments", level: 1, steps: 3, link: "./?qa=1&qaLatency=0&qaStorage=normal&qaScenario=fixtures&q=paris" },
    { id: "storage", level: 2, steps: 3, link: "./?qa=1&qaLatency=0&qaStorage=quota&qaScenario=fixtures&q=paris" },
    { id: "language", level: 2, steps: 3, link: "./?qa=1&qaLatency=0&qaStorage=normal&qaScenario=fixtures&lang=en" },
    { id: "csv", level: 2, steps: 3, link: "./?qa=1&qaLatency=0&qaStorage=normal&qaScenario=fixtures&q=900000084" },
    { id: "errors", level: 3, steps: 3, link: "./?qa=1&qaLatency=0&qaStorage=normal&qaScenario=429&q=paris" },
    { id: "contract", level: 3, steps: 3, link: "./?qa=1&qaLatency=0&qaStorage=normal&qaScenario=fixtures&view=detail&siren=900000001" }
]);

/**
 * Identifiants d'exercices terminés, relus depuis le stockage.
 * @param {unknown} value
 * @returns {string[]}
 */
export function sanitizeExercises(value) {
    if (!Array.isArray(value)) return [];
    return EXERCISES.map(e => e.id).filter(id => value.includes(id));
}
