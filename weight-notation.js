/* वृत्तरत्नाकरः १.९: लृजुः, ग्वक्रः. Display only; L/G remain the data model. */
const ChandasNotation = Object.freeze({
  symbol(w) { return w === 'L' ? '।' : w === 'G' ? 'ऽ' : '·'; },
  mark(w) { return `<span class="weight-glyph" aria-hidden="true">${this.symbol(w)}</span>`; }
});
