import {seeded, shuffle} from "./exercises.mjs?v=23";

export function createPhrasebookOrder(entries,spokenCounts = {}) {
  let cachedSeed, deck, frequencyDeck;

  function arrange(matches, order) {
    if (matches.length < 2) return matches;
    if (order?.by === "frequency") {
      // Equal observed counts have no frequency ordering. Keep ties stable across pages and filters.
      frequencyDeck ??= shuffle(entries,seeded("spoken-frequency-ties"))
        .sort((a,b) => (spokenCounts[b.id] ?? -1) - (spokenCounts[a.id] ?? -1));
      const included = new Set(matches);
      return frequencyDeck.filter(entry => included.has(entry));
    }
    if (!order?.seed) return matches;
    if (order.seed !== cachedSeed) {
      deck = shuffle(entries, seeded(order.seed));
      cachedSeed = order.seed;
    }
    const included = new Set(matches);
    const ordered = deck.filter(entry => included.has(entry));
    return order.reverse ? ordered.reverse() : ordered;
  }

  function next(matches, previousFirstId, seed) {
    const order = {seed, reverse:false};
    // A repeat click also changes a two-entry list. Reversing the whole deck
    // keeps the relative order consistent when a filter later adds or drops entries.
    if (matches.length > 1 && arrange(matches, order)[0].id === previousFirstId) order.reverse = true;
    return order;
  }

  return {arrange, next};
}
