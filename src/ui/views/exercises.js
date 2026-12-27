// @ts-check
import { EXERCISES } from "../../core/exercises.js";

/**
 * Exercices QA guidés (US-63) : objectif, étapes, questions à se poser, indice et suivi local.
 * @param {import("../app-context.js").AppContext} ctx
 */
export function createExercisesView(ctx) {
    const { dom, store } = ctx;
    const { h, $, replace } = dom;

    /** @param {string} id @param {boolean} done */
    function setDone(id, done) {
        const others = store.get().exercises.filter(x => x !== id);
        store.set({ exercises: done ? [...others, id] : others });
        ctx.persist("exercises");
        renderProgress();
    }

    function renderProgress() {
        const done = store.get().exercises.length;
        $("#exercisesStatus").textContent = ctx.t("exercises.progress", { done, total: EXERCISES.length });
        const bar = /** @type {HTMLProgressElement} */ ($("#exercisesProgress"));
        bar.max = EXERCISES.length;
        bar.value = done;
    }

    function render() {
        const t = ctx.t;
        const done = store.get().exercises;
        renderProgress();
        replace(
            $("#exercisesList"),
            ...EXERCISES.map((e, i) =>
                h(
                    "article",
                    { class: "panel exercise", "data-testid": `exercise-${e.id}` },
                    h("p", {}, h("span", { class: "pill" }, t(`exercises.level${e.level}`))),
                    h("h3", { "aria-level": "2" }, `${i + 1}. ${t(`exercise.${e.id}.title`)}`),
                    h("p", {}, t(`exercise.${e.id}.goal`)),
                    h("ol", {}, ...Array.from({ length: e.steps }, (_, n) => h("li", {}, t(`exercise.${e.id}.step${n + 1}`)))),
                    h("p", {}, h("b", {}, `${t("exercises.question")} : `), t(`exercise.${e.id}.question`)),
                    h(
                        "details",
                        { "data-testid": "exercise-hint" },
                        h("summary", {}, t("exercises.hint")),
                        h("p", { class: "muted" }, t(`exercise.${e.id}.hint`))
                    ),
                    h(
                        "div",
                        { class: "actions" },
                        h("a", { class: "button", href: e.link, "data-testid": "exercise-start" }, t("exercises.start")),
                        h(
                            "label",
                            { class: "inline-check" },
                            h("input", {
                                type: "checkbox",
                                checked: done.includes(e.id),
                                "data-testid": "exercise-done",
                                onchange: (/** @type {Event} */ event) => setDone(e.id, /** @type {HTMLInputElement} */ (event.target).checked)
                            }),
                            h("span", {}, t("exercises.done"))
                        )
                    )
                )
            )
        );
    }

    return { render };
}
