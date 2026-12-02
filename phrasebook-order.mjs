import {seeded, shuffle} from "./exercises.mjs?v=18";

export function createPhrasebookOrder(entries) {
  let cachedSeed, deck;

  function arrange(matches, order) {
    if (matches.length < 2) return matches;
    if (order?.by === "frequency") {
      const bands = {everyday:[],common:[],situational:[]};
      for (const entry of matches) bands[entry.frequency].push(entry);
      return [...bands.everyday,...bands.common,...bands.situational];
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
