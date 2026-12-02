// Double Booked — the 12 authored boards.
//
// Design (per board): two words, four pictures. Word A and word B each
// name exactly two pictures in two DIFFERENT senses, and exactly one picture
// is named by both words. The shared picture is the trap: stamp the wrong
// word on it first and the other word is stranded.
//
// Which word owns the extra interpretation varies from board to board, so
// there is no "always stamp the second ticket first" meta-solution: on some
// boards words[0] names three pictures, on others words[1] does. Card
// placement is also shuffled per board at runtime (state.js), so the
// solution is never a fixed row or diagonal.
//
// Every card: { id, art, gloss, senses: { WORD: 'the sense it uses' } }.
// A pair is legal only when BOTH cards accept the word in two different
// senses (rules.js), so the senses are the real content — write them so a
// careful player can tell them apart (no two senses on a winning pair may
// describe the same meaning, e.g. never two "pool of money" readings).

export const TIERS = [1, 2, 3, 4];

export const BOARDS = [
  {
    id: 'band-ring',
    tier: 1,
    words: ['BAND', 'RING'],
    cards: [
      { id: 'brass', art: 'brass', gloss: 'A brass band in full voice', senses: { BAND: 'musical ensemble' } },
      { id: 'jewelry', art: 'jewelry', gloss: 'A plain wedding jewel', senses: { BAND: 'jewelry', RING: 'jewelry' } },
      { id: 'boxing', art: 'boxing', gloss: 'Fighters in the ring', senses: { RING: 'sporting enclosure' } },
      { id: 'radio', art: 'radio', gloss: 'Tuning across the band', senses: { BAND: 'frequency range' } },
    ],
  },
  {
    id: 'boot-trunk',
    tier: 1,
    words: ['BOOT', 'TRUNK'],
    cards: [
      { id: 'boot', art: 'boot', gloss: 'A sturdy hiking boot', senses: { BOOT: 'footwear' } },
      { id: 'suitcase', art: 'suitcase', gloss: 'A traveller’s big case', senses: { TRUNK: 'luggage' } },
      { id: 'cartrunk', art: 'cartrunk', gloss: 'A car’s rear storage', senses: { BOOT: 'car storage', TRUNK: 'car storage' } },
      { id: 'elephant', art: 'elephant', gloss: 'An elephant’s long nose', senses: { TRUNK: 'proboscis' } },
    ],
  },
  {
    id: 'match-game',
    tier: 1,
    words: ['GAME', 'MATCH'],
    cards: [
      { id: 'matchstick', art: 'matchstick', gloss: 'A single strike-anywhere match', senses: { MATCH: 'fire-starter' } },
      { id: 'boardgame', art: 'boardgame', gloss: 'A board with pieces to move', senses: { GAME: 'a board game' } },
      { id: 'football', art: 'football', gloss: 'A football match under lights', senses: { MATCH: 'a contest', GAME: 'a contest' } },
      { id: 'deer', art: 'deer', gloss: 'A deer, hunted as game', senses: { GAME: 'hunted animals' } },
    ],
  },
  {
    id: 'crane-lift',
    tier: 2,
    words: ['CRANE', 'LIFT'],
    cards: [
      { id: 'cranebird', art: 'cranebird', gloss: 'A grey heron-like bird', senses: { CRANE: 'the bird' } },
      { id: 'skilift', art: 'skilift', gloss: 'Chairs carrying skiers uphill', senses: { LIFT: 'a ski lift' } },
      { id: 'towercrane', art: 'towercrane', gloss: 'Raising a steel beam', senses: { CRANE: 'lifting machine', LIFT: 'raising a load' } },
      { id: 'elevator', art: 'elevator', gloss: 'A lift that carries people', senses: { LIFT: 'passenger lift' } },
    ],
  },
  {
    id: 'spring-coil',
    tier: 2,
    words: ['COIL', 'SPRING'],
    cards: [
      { id: 'springflowers', art: 'springflowers', gloss: 'The first flowers of the year', senses: { SPRING: 'the season' } },
      { id: 'hose', art: 'hose', gloss: 'A hose wound for storage', senses: { COIL: 'wound hose' } },
      { id: 'metalspring', art: 'metalspring', gloss: 'A coiled metal spring', senses: { SPRING: 'elastic coil', COIL: 'elastic coil' } },
      { id: 'coppercoil', art: 'coppercoil', gloss: 'Copper windings in a radio', senses: { COIL: 'electric windings' } },
    ],
  },
  {
    id: 'note-bill',
    tier: 2,
    words: ['NOTE', 'BILL'],
    cards: [
      { id: 'musicnote', art: 'musicnote', gloss: 'One clear musical sound', senses: { NOTE: 'a musical sound' } },
      { id: 'playbill', art: 'playbill', gloss: 'A poster advertising a play', senses: { BILL: 'a printed poster' } },
      { id: 'money', art: 'money', gloss: 'A paper banknote', senses: { NOTE: 'paper money', BILL: 'paper money' } },
      { id: 'restaurant', art: 'restaurant', gloss: 'The check at the end of a meal', senses: { BILL: 'a charge to pay' } },
    ],
  },
  {
    id: 'nail-tack',
    tier: 3,
    words: ['NAIL', 'TACK'],
    cards: [
      { id: 'fingernail', art: 'fingernail', gloss: 'The hard tip of a finger', senses: { NAIL: 'fingernail' } },
      { id: 'sailboat', art: 'sailboat', gloss: 'A sailboat changing direction', senses: { TACK: 'changing course' } },
      { id: 'metalnail', art: 'metalnail', gloss: 'A short, broad-headed spike', senses: { NAIL: 'a spike', TACK: 'a spike' } },
      { id: 'saddle', art: 'saddle', gloss: 'A horse’s riding gear', senses: { TACK: 'horse gear' } },
    ],
  },
  {
    id: 'bow-knot',
    tier: 3,
    words: ['KNOT', 'BOW'],
    cards: [
      { id: 'prow', art: 'prow', gloss: 'The front of a ship', senses: { BOW: 'ship’s front' } },
      { id: 'speedometer', art: 'speedometer', gloss: 'A ship’s speed in knots', senses: { KNOT: 'a unit of speed' } },
      { id: 'ribbon', art: 'ribbon', gloss: 'A ribbon tied in a loop', senses: { BOW: 'a tied loop', KNOT: 'a tied loop' } },
      { id: 'woodknot', art: 'woodknot', gloss: 'A hard knot in a plank', senses: { KNOT: 'a bump in wood' } },
    ],
  },
  {
    id: 'light-torch',
    tier: 3,
    words: ['LIGHT', 'TORCH'],
    cards: [
      { id: 'lamp', art: 'lamp', gloss: 'A desk lamp, switched on', senses: { LIGHT: 'a lamp' } },
      { id: 'torchsong', art: 'torchsong', gloss: 'A sad song of lost love', senses: { TORCH: 'a torch song' } },
      { id: 'torchfire', art: 'torchfire', gloss: 'A flaming stick carried high', senses: { LIGHT: 'a flame', TORCH: 'a flame' } },
      { id: 'welding', art: 'welding', gloss: 'A tool for joining metal', senses: { TORCH: 'a welding tool' } },
    ],
  },
  {
    id: 'pen-sty',
    tier: 4,
    words: ['STY', 'PEN'],
    cards: [
      { id: 'fountainpen', art: 'fountainpen', gloss: 'A pen that writes in ink', senses: { PEN: 'writing instrument' } },
      { id: 'messyroom', art: 'messyroom', gloss: 'A bedroom in a terrible state', senses: { STY: 'a messy place' } },
      { id: 'pigpen', art: 'pigpen', gloss: 'A fenced yard for pigs', senses: { PEN: 'an enclosure', STY: 'a pig’s pen' } },
      { id: 'eyelid', art: 'eyelid', gloss: 'A swollen eyelid', senses: { STY: 'eyelid swelling' } },
    ],
  },
  {
    id: 'draft-check',
    tier: 4,
    words: ['DRAFT', 'CHECK'],
    cards: [
      { id: 'sketch', art: 'sketch', gloss: 'A rough sketch in pencil', senses: { DRAFT: 'a rough version' } },
      { id: 'checklist', art: 'checklist', gloss: 'Ticking items off a list', senses: { CHECK: 'verifying a list' } },
      { id: 'bankcheck', art: 'bankcheck', gloss: 'A bank’s written order to pay', senses: { DRAFT: 'a bank order', CHECK: 'a bank order' } },
      { id: 'chessking', art: 'chessking', gloss: 'A king under attack', senses: { CHECK: 'a chess threat' } },
    ],
  },
  {
    id: 'capital-fund',
    tier: 4,
    words: ['FUND', 'CAPITAL'],
    cards: [
      { id: 'skyline', art: 'skyline', gloss: 'A government district skyline', senses: { CAPITAL: 'seat of government' } },
      { id: 'fundchart', art: 'fundchart', gloss: 'An investment fund’s rising chart', senses: { FUND: 'an investment fund' } },
      { id: 'vault', art: 'vault', gloss: 'A company’s reserve, earmarked for growth', senses: { CAPITAL: 'business money', FUND: 'money set aside' } },
      { id: 'project', art: 'project', gloss: 'Coins for a new project', senses: { FUND: 'backing a project' } },
    ],
  },
];

export const FIRST_EDITION = [BOARDS[0], BOARDS[3], BOARDS[6], BOARDS[9]];

export const BOARDS_BY_ID = Object.fromEntries(BOARDS.map((b) => [b.id, b]));

export function boardsByTier(tier) {
  return BOARDS.filter((b) => b.tier === tier);
}
