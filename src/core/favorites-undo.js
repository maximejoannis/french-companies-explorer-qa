// @ts-check
/**
 * Annulation d'une suppression de favoris (US-65).
 * @typedef {{ favorite: any, index: number }} RemovedFavorite
 * @typedef {{ note: string, tags: string[] }} Meta
 */

/**
 * Remet les favoris à leur place, avec leurs notes et tags. Un favori ajouté entre-temps est conservé.
 * @param {{ favorites: any[], favoriteMeta: Record<string, Meta> }} state
 * @param {RemovedFavorite[]} removed triés par position
 * @param {Record<string, Meta>} removedMeta
 * @param {number} max
 * @returns {{ favorites: any[], favoriteMeta: Record<string, Meta>, restored: number }}
 */
export function restoreFavorites(state, removed, removedMeta, max) {
    const sirens = new Set(removed.map(r => r.favorite.siren));
    const favorites = state.favorites.filter(f => !sirens.has(f.siren));
    const favoriteMeta = { ...state.favoriteMeta };
    let restored = 0;
    for (const { favorite, index } of removed) {
        if (favorites.length >= max) break;
        favorites.splice(index, 0, favorite);
        if (removedMeta[favorite.siren]) favoriteMeta[favorite.siren] = removedMeta[favorite.siren];
        restored += 1;
    }
    return { favorites, favoriteMeta, restored };
}
