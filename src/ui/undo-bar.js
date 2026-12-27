// @ts-check
import { setHidden } from "./dom.js";

/**
 * Barre « Annuler » (US-65), séparée du toast pour ne pas en modifier le texte.
 * Le compte à rebours s'arrête au survol et tant que le bouton a le focus (WCAG 2.2.1).
 * @param {{ bar: HTMLElement, message: HTMLElement, button: HTMLElement, timers: { setTimeout: typeof setTimeout, clearTimeout: typeof clearTimeout }, duration: number, focusAfter: () => void }} deps
 */
export function createUndoBar({ bar, message, button, timers, duration, focusAfter }) {
    /** @type {ReturnType<typeof setTimeout>|null} */
    let timer = null;
    /** @type {(() => void)|null} */
    let action = null;

    function stop() {
        if (timer !== null) timers.clearTimeout(timer);
        timer = null;
    }
    function clear() {
        stop();
        action = null;
        setHidden(bar, true);
    }
    function start() {
        stop();
        if (action) timer = timers.setTimeout(clear, duration);
    }
    bar.addEventListener("mouseenter", stop);
    bar.addEventListener("mouseleave", start);
    bar.addEventListener("focusin", stop);
    bar.addEventListener("focusout", start);
    function run() {
        const undo = action;
        clear();
        undo?.();
    }
    button.addEventListener("click", () => {
        run();
        focusAfter();
    });

    return {
        /** @param {string} text @param {() => void} undo */
        show(text, undo) {
            action = undo;
            message.textContent = text;
            setHidden(bar, false);
            start();
        },
        /** Annule depuis le clavier, sans déplacer le focus. */
        run,
        clear
    };
}
