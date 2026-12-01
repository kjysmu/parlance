const shapes = {
  headphones:'<path d="M3.5 14v-2.5a8.5 8.5 0 0 1 17 0V14"/><rect x="3.2" y="11.5" width="4.5" height="8.7" rx="2"/><rect x="16.3" y="11.5" width="4.5" height="8.7" rx="2"/>',
  user:'<circle cx="12" cy="8" r="3.7"/><path d="M4.5 20c.4-4.4 3.4-6.8 7.5-6.8s7.1 2.4 7.5 6.8"/>',
  cloud:'<path d="M6.5 18a5 5 0 0 1-.3-10 6.5 6.5 0 0 1 12.2 2 4 4 0 0 1-.4 8z"/>',
  award:'<path d="m8.2 14-1.3 7 5.1-2.9 5.1 2.9-1.3-7"/><circle cx="12" cy="8.8" r="6.3"/><path d="m9.3 8.8 1.8 1.7 3.6-3.6"/>',
  target:'<circle cx="12" cy="12" r="8.7"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
  arrow:'<path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5"/>',back:'<path d="M19.5 12h-14M11 6.5 5.5 12l5.5 5.5"/>',
  practice: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.5"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.5"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.5"/><rect x="14" y="14" width="6.5" height="6.5" rx="1.5"/>',
  book: '<path d="M12 6.4C9.6 4.5 6.3 4 2.8 4.6v14.1c3.5-.6 6.8 0 9.2 1.8 2.4-1.8 5.7-2.4 9.2-1.8V4.6c-3.5-.6-6.8-.1-9.2 1.8zM12 6.5v14"/>',
  progress: '<path d="M4 20.3h16M6.3 16.5v-5M12 16.5V7.8M17.7 16.5V4"/>',
  flame: '<path d="M13.8 2.6c.6 4.2-1.7 5.3-2.1 7.9-1.1-.7-1.8-1.9-1.9-3.1C7.1 9.6 5 12.1 5 15.1a7 7 0 0 0 14 0c0-3.4-2.1-7.4-5.2-12.5z"/><path d="M10.3 18.7c-1.1-2 .4-3.4 1.7-4.5.2 1.1 1.5 1.8 1.9 3.1"/>',
  calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="2.2"/><path d="M7.5 3v5M16.5 3v5M3.5 10.5h17M8 14h2M14 14h2"/>',
  moon: '<path d="M20 14.4A8.5 8.5 0 0 1 9.6 3.5a8.6 8.6 0 1 0 10.4 10.9z"/>',
  screen: '<rect x="2.8" y="4.2" width="18.4" height="13" rx="2"/><path d="M12 17.5v3M8 20.5h8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1.7v2.8M12 19.5v2.8M1.7 12h2.8M19.5 12h2.8M4.7 4.7l2 2M17.3 17.3l2 2M4.7 19.3l2-2M17.3 6.7l2-2"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.6 2.3"/>',
  list: '<rect x="5" y="3.8" width="14" height="16.4" rx="2"/><path d="M9 8.2h6M9 12h6M9 15.8h4"/>',
  play: '<path fill="currentColor" stroke="none" d="M6.6 4.4a1.25 1.25 0 0 1 1.85-1.1l12 7.56a1.35 1.35 0 0 1 0 2.28l-12 7.56A1.25 1.25 0 0 1 6.6 19.6z"/>',
  mic: '<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 10.5v1a6.5 6.5 0 0 0 13 0v-1M12 18v3M8.5 21h7"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  bookmark: '<path d="M6.2 4.8c0-.8.7-1.5 1.5-1.5h8.6c.8 0 1.5.7 1.5 1.5v15.8l-5.8-4.3-5.8 4.3z"/>',
  bookmarked: '<path fill="currentColor" stroke="none" d="M6 4.5C6 3.7 6.7 3 7.5 3h9c.8 0 1.5.7 1.5 1.5v17L12 17l-6 4.5z"/>',
  audio: '<path d="M4 9h4l5-4v14l-5-4H4zM16.4 8.6a5 5 0 0 1 0 6.8M19.4 5.7a9 9 0 0 1 0 12.6"/>',
  search: '<circle cx="10.6" cy="10.6" r="6.3"/><path d="m15.3 15.3 5.2 5.2"/>',
  shuffle: '<path d="M3 6.5h2.5c4.5 0 7.5 11 12 11H21M17.5 14l3.5 3.5-3.5 3.5M3 17.5h2.5c1.9 0 3.6-2 5.1-4.4M13.5 8.9c1.3-1.5 2.6-2.4 4-2.4H21M17.5 3 21 6.5 17.5 10"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m4.8 12 4.4 4.5L19.3 6.4" stroke-width="2.2"/>',
  cross: '<path d="m6.5 6.5 11 11m0-11-11 11"/>',
  retry: '<path d="M3.7 11a8.3 8.3 0 1 1 1.9 6.4M3.5 5.6V11h5.4"/>',
  spark: '<path d="m12 3 1.7 5.2L19 10l-5.3 1.8L12 17l-1.7-5.2L5 10l5.3-1.8zM19.3 15v5.6M16.5 17.8h5.6"/>',
  cards: '<g transform="rotate(-13 10.5 12.5)"><rect x="3.2" y="5" width="13" height="15" rx="2.2" fill="var(--tile)" /></g><rect x="7" y="3.7" width="13.7" height="15.7" rx="2.2" fill="var(--tile)"/><path d="m10.1 15.3 3.5-8.1 3.6 8.1m-5.7-2.6h4.3"/>',
  quotes: '<path d="M3.4 10.6c0-3 2.1-5.3 5.7-6.5l1.2 2.3C8 7.3 7 8.6 7 10.4h3.7v7.4H3.4zm10.1 0c0-3 2.1-5.3 5.7-6.5l1.2 2.3c-2.3.9-3.3 2.2-3.3 4h3.7v7.4h-7.3z" fill="currentColor" stroke="none"/>',
  chat: '<path d="M10.5 16.6c1.1 1.9 3.4 2.9 5.4 2.9.7 0 1.4 0 2.1-.3l3.3 1-.9-3a5.5 5.5 0 0 0 .8-2.7c0-2.4-1.7-4.4-4.2-5"/><path fill="var(--tile)" d="M9.7 3.7c4.2 0 7.3 2.6 7.3 6s-3.1 6-7.3 6c-.9 0-1.8-.1-2.7-.4l-4.6 1.5 1.3-3.9a5.2 5.2 0 0 1-1.2-3.2c0-3.4 3.1-6 7.2-6z"/><path d="M6.8 9.7h5.8"/>'
};

export function icon(name, size = 20) {
  return '<svg class="icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (shapes[name] || "") + '</svg>';
}
