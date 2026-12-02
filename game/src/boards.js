// The authored boards: 12 hand-written boards in 4 difficulty tiers, 3 per
// tier. One edition draws one board from each tier.
//
// Every board follows the same shape: two word tickets, four picture cards.
// One card (the "shared" card) accepts both words; one card accepts only the
// second word; two cards accept only the first word. So the only complete
// assignment is word A on its two cards and word B on its two cards — but a
// player who stamps word A on its first card plus the shared card has made a
// valid pair with two different senses, and strands word B. That trap is the
// game: a locally correct pair can spoil the whole board.
//
// A pair is valid when both cards accept the word and the two senses differ
// (see rules.js). No answer key is stored: any complete assignment that
// satisfies the stated rules is accepted, exactly as the rules promise.

export const TIERS = 4;

/**
 * One card: the picture to draw (draw.js keys on `art`), the short gloss the
 * player reads on the card, and the senses it accepts, keyed by word. The
 * sense label is the meaning the word has for this picture; it is shown
 * under the stamp once the pair is filed.
 */
export const BOARDS = [
  // ---- Tier 1: concrete, immediately recognizable subjects. ----
  {
    id: 'band-ring',
    tier: 1,
    words: ['BAND', 'RING'],
    cards: [
      { id: 'brass', art: 'brass', gloss: 'A group of musicians', senses: { BAND: 'musical ensemble' } },
      { id: 'jewelry', art: 'jewelry', gloss: 'A plain wedding jewel', senses: { BAND: 'jewelry', RING: 'jewelry' } },
      { id: 'boxing', art: 'boxing', gloss: 'Where the bout takes place', senses: { RING: 'sporting enclosure' } },
      { id: 'radio', art: 'radio', gloss: 'A range of radio frequencies', senses: { BAND: 'frequency range' } },
    ],
  },
  {
    id: 'boot-trunk',
    tier: 1,
    words: ['BOOT', 'TRUNK'],
    cards: [
      { id: 'boot', art: 'boot', gloss: 'A sturdy hiking shoe', senses: { BOOT: 'footwear' } },
      { id: 'booting', art: 'booting', gloss: 'A computer starting up', senses: { BOOT: 'starting up' } },
      { id: 'cartrunk', art: 'cartrunk', gloss: 'The storage at a car’s rear', senses: { BOOT: 'car storage', TRUNK: 'car storage' } },
      { id: 'elephant', art: 'elephant', gloss: 'An elephant’s long nose', senses: { TRUNK: 'proboscis' } },
    ],
  },
  {
    id: 'match-game',
    tier: 1,
    words: ['MATCH', 'GAME'],
    cards: [
      { id: 'matchstick', art: 'matchstick', gloss: 'One wooden fire-starter', senses: { MATCH: 'fire-starter' } },
      { id: 'socks', art: 'socks', gloss: 'A pair that goes together', senses: { MATCH: 'a pair' } },
      { id: 'football', art: 'football', gloss: 'Ninety minutes on the pitch', senses: { MATCH: 'a contest', GAME: 'a contest' } },
      { id: 'videogame', art: 'videogame', gloss: 'Played with a controller', senses: { GAME: 'video game' } },
    ],
  },

  // ---- Tier 2: familiar secondary meanings. ----
  {
    id: 'crane-lift',
    tier: 2,
    words: ['CRANE', 'LIFT'],
    cards: [
      { id: 'cranebird', art: 'cranebird', gloss: 'A long-necked wading bird', senses: { CRANE: 'the bird' } },
      { id: 'neck', art: 'neck', gloss: 'Stretching to see over the crowd', senses: { CRANE: 'stretching to see' } },
      { id: 'towercrane', art: 'towercrane', gloss: 'It hoists steel beams on site', senses: { CRANE: 'lifting machine', LIFT: 'lifting machine' } },
      { id: 'elevator', art: 'elevator', gloss: 'A box that carries people up', senses: { LIFT: 'passenger lift' } },
    ],
  },
  {
    id: 'spring-coil',
    tier: 2,
    words: ['SPRING', 'COIL'],
    cards: [
      { id: 'waterspring', art: 'waterspring', gloss: 'Water bubbling from rock', senses: { SPRING: 'a water source' } },
      { id: 'springflowers', art: 'springflowers', gloss: 'The season after winter', senses: { SPRING: 'the season' } },
      { id: 'metalspring', art: 'metalspring', gloss: 'It bounces back when pressed', senses: { SPRING: 'elastic coil', COIL: 'elastic coil' } },
      { id: 'rope', art: 'rope', gloss: 'A rope wound in loops', senses: { COIL: 'wound loops' } },
    ],
  },
  {
    id: 'note-bill',
    tier: 2,
    words: ['NOTE', 'BILL'],
    cards: [
      { id: 'musicnote', art: 'musicnote', gloss: 'One sound on the stave', senses: { NOTE: 'a musical sound' } },
      { id: 'sticky', art: 'sticky', gloss: 'A reminder stuck to the fridge', senses: { NOTE: 'a written reminder' } },
      { id: 'money', art: 'money', gloss: 'Paper money in your wallet', senses: { NOTE: 'paper money', BILL: 'paper money' } },
      { id: 'restaurant', art: 'restaurant', gloss: 'What the waiter brings at the end', senses: { BILL: 'a charge to pay' } },
    ],
  },

  // ---- Tier 3: the strongest association sits on the shared card. ----
  {
    id: 'nail-tack',
    tier: 3,
    words: ['NAIL', 'TACK'],
    cards: [
      { id: 'fingernail', art: 'fingernail', gloss: 'The hard tip of a finger', senses: { NAIL: 'finger tip' } },
      { id: 'singer', art: 'singer', gloss: 'She nailed the performance', senses: { NAIL: 'did it perfectly' } },
      { id: 'metalnail', art: 'metalnail', gloss: 'A spike hammered into wood', senses: { NAIL: 'a spike', TACK: 'a spike' } },
      { id: 'saddle', art: 'saddle', gloss: 'A horse’s riding gear', senses: { TACK: 'horse gear' } },
    ],
  },
  {
    id: 'bow-knot',
    tier: 3,
    words: ['BOW', 'KNOT'],
    cards: [
      { id: 'prow', art: 'prow', gloss: 'The front of a ship', senses: { BOW: 'ship’s front' } },
      { id: 'curtain', art: 'curtain', gloss: 'Taking a bow after the show', senses: { BOW: 'bending forward' } },
      { id: 'ribbon', art: 'ribbon', gloss: 'A loop tied in ribbon', senses: { BOW: 'a tied loop', KNOT: 'a tied loop' } },
      { id: 'shoelace', art: 'shoelace', gloss: 'Tied laces on a shoe', senses: { KNOT: 'tied laces' } },
    ],
  },
  {
    id: 'light-torch',
    tier: 3,
    words: ['LIGHT', 'TORCH'],
    cards: [
      { id: 'lamp', art: 'lamp', gloss: 'A lamp on the desk', senses: { LIGHT: 'a lamp' } },
      { id: 'candle', art: 'candle', gloss: 'Setting a candle alight', senses: { LIGHT: 'setting alight' } },
      { id: 'torchfire', art: 'torchfire', gloss: 'A flaming stick carried high', senses: { LIGHT: 'a flame', TORCH: 'a flame' } },
      { id: 'flashlight', art: 'flashlight', gloss: 'A torch you switch on', senses: { TORCH: 'a hand lamp' } },
    ],
  },

  // ---- Tier 4: a familiar abstract sense beside concrete ones. ----
  {
    id: 'pen-sty',
    tier: 4,
    words: ['PEN', 'STY'],
    cards: [
      { id: 'fountainpen', art: 'fountainpen', gloss: 'It writes in ink', senses: { PEN: 'writing instrument' } },
      { id: 'playpen', art: 'playpen', gloss: 'A safe pen for a baby', senses: { PEN: 'an enclosure' } },
      { id: 'pigpen', art: 'pigpen', gloss: 'A fenced pen for pigs', senses: { PEN: 'an enclosure', STY: 'a pig’s pen' } },
      { id: 'eyelid', art: 'eyelid', gloss: 'A sore bump on the eyelid', senses: { STY: 'eyelid swelling' } },
    ],
  },
  {
    id: 'draft-cheque',
    tier: 4,
    words: ['DRAFT', 'CHEQUE'],
    cards: [
      { id: 'sketch', art: 'sketch', gloss: 'A rough first sketch', senses: { DRAFT: 'a rough version' } },
      { id: 'draught', art: 'draught', gloss: 'Cold air through the window', senses: { DRAFT: 'a current of air' } },
      { id: 'bankdraft', art: 'bankdraft', gloss: 'A bank’s written order to pay', senses: { DRAFT: 'a bank order', CHEQUE: 'a bank order' } },
      { id: 'cheque', art: 'cheque', gloss: 'Your own written order to pay', senses: { CHEQUE: 'a personal order' } },
    ],
  },
  {
    id: 'capital-fund',
    tier: 4,
    words: ['CAPITAL', 'FUND'],
    cards: [
      { id: 'skyline', art: 'skyline', gloss: 'The capital city’s skyline', senses: { CAPITAL: 'seat of government' } },
      { id: 'lettera', art: 'lettera', gloss: 'A big letter A', senses: { CAPITAL: 'upper case' } },
      { id: 'vault', art: 'vault', gloss: 'Money locked in a vault', senses: { CAPITAL: 'money for business', FUND: 'money set aside' } },
      { id: 'charity', art: 'charity', gloss: 'A collection box for charity', senses: { FUND: 'money for a cause' } },
    ],
  },
];

/** Boards of one tier, in author order. */
export function boardsOfTier(tier) {
  return BOARDS.filter((board) => board.tier === tier);
}

/** The first board of each tier: the curated first edition. */
export function firstEditionBoards() {
  const boards = [];
  for (let tier = 1; tier <= TIERS; tier += 1) boards.push(boardsOfTier(tier)[0]);
  return boards;
}
