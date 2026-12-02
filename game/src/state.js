// The run's state: which boards this edition drew, which pairs are filed,
// what is selected, and which screen is showing. Pure data plus the small
// transitions; rendering lives in render.js, the rules in rules.js.
import { BEST_KEY, BOARDS_PER_RUN } from './config.js';
import { boardsByTier, FIRST_EDITION, TIERS } from './boards.js';
import { pairValid, remainingPairExists } from './rules.js';

/** A small deterministic RNG so ?seed=N replays the same edition. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Shuffle the four card positions with a seeded RNG. */
function shuffledLayout(rng) {
  const layout = [0, 1, 2, 3];
  for (let i = layout.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [layout[i], layout[j]] = [layout[j], layout[i]];
  }
  return layout;
}

/**
 * One card layout per board: layout[pos] is the card shown at that display
 * position. Seed 0, board 1 keeps the curated BAND/RING layout for teaching;
 * every other board is shuffled, so no row, column or diagonal ever solves
 * the puzzle — the player has to read the pictures.
 */
export function layoutsFor(seed, count) {
  const layouts = [];
  for (let pos = 0; pos < count; pos += 1) {
    if (seed === 0 && pos === 0) {
      layouts.push([0, 1, 2, 3]);
    } else {
      layouts.push(shuffledLayout(mulberry32((seed * 31 + pos * 7 + 11) >>> 0)));
    }
  }
  return layouts;
}

/** Draw one board per tier. Seed 0 (the default) is the curated first edition. */
export function drawEdition(seed) {
  if (seed === 0) return FIRST_EDITION.slice();
  const rng = mulberry32(seed);
  const boards = [];
  for (const tier of TIERS) {
    const tierBoards = boardsByTier(tier);
    boards.push(tierBoards[Math.floor(rng() * tierBoards.length)]);
  }
  return boards;
}

const QUEUE_KEY = 'double-booked.tier-queues';

function readQueues() {
  try {
    return JSON.parse(window.localStorage.getItem(QUEUE_KEY) ?? '{}');
  } catch {
    return {};
  }
}

function writeQueues(queues) {
  try {
    window.localStorage.setItem(QUEUE_KEY, JSON.stringify(queues));
  } catch {
    // Storage can be off (private windows): rotation then lasts this visit only.
  }
}

/**
 * "Play another edition" cycles through each tier's boards before any
 * repeat, so a replay never serves the same four boards twice in a row.
 * The rotation is kept in localStorage between visits; a fresh queue starts
 * after the curated first edition, so its first board is not repeated.
 */
export function drawRotationEdition() {
  const queues = readQueues();
  const boards = [];
  for (const tier of TIERS) {
    const tierBoards = boardsByTier(tier);
    let q = queues[tier];
    if (!q || !Array.isArray(q.order) || q.order.length !== tierBoards.length) {
      q = { order: tierBoards.map((b) => b.id), next: 1 };
    }
    const id = q.order[q.next % q.order.length];
    const board = tierBoards.find((b) => b.id === id) ?? tierBoards[0];
    boards.push(board);
    q.next += 1;
    if (q.next >= q.order.length) {
      q.next = 0;
      // Next cycle: the board just played goes last, so the next edition
      // always starts with a board the player has not just finished.
      const rest = q.order.filter((x) => x !== id);
      for (let i = rest.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      q.order = [...rest, id];
    }
    queues[tier] = q;
  }
  writeQueues(queues);
  return boards;
}

export const TWIST_HINT = 'One picture fits both words. You choose who gets it.';

export function createRun(seed, boards = null) {
  const drawn = boards ?? drawEdition(seed);
  return {
    seed,
    boards: drawn,
    layouts: layoutsFor(seed, drawn.length),
    boardIndex: 0,
    // stamps: [{ word, wordIndex, cards: [i, j], senses: [a, b] }]
    stamps: [],
    selectedWord: null,
    selectedCards: [],
    focusedPos: 0,
    // stranded: { word, wordIndex, neededCard } once a stamp leaves the
    // other word with no pair; stays until the stamp is undone.
    stranded: null,
    feedback: TWIST_HINT,
    feedbackKind: 'hint',
    undos: 0,
    screen: 'play', // 'play' | 'help' | 'done'
    helpReturn: 'play',
  };
}

export function currentBoard(run) {
  return run.boards[run.boardIndex];
}

/** Cards of the current board not yet filed under a stamp. */
export function unfiledCards(run) {
  const filed = new Set(run.stamps.flatMap((stamp) => stamp.cards));
  return [0, 1, 2, 3].filter((card) => !filed.has(card));
}

export function pairsFiled(run) {
  return run.boardIndex * 2 + run.stamps.length;
}

/** The stranded message, naming the picture the stranded word needs. */
export function strandedFeedback(run) {
  const board = currentBoard(run);
  const s = run.stranded;
  if (!s) return null;
  const gloss = s.neededCard !== null ? board.cards[s.neededCard].gloss : null;
  return gloss
    ? `“${s.word}” is stranded — it needs “${gloss.charAt(0).toLowerCase()}${gloss.slice(1)}”. Undo the stamp.`
    : `“${s.word}” is stranded. Undo the stamp.`;
}

/** Try to stamp the selected word on the two selected cards. */
export function stampPair(run) {
  const board = currentBoard(run);
  if (run.selectedWord === null || run.selectedCards.length !== 2) return run;
  const word = board.words[run.selectedWord];
  if (run.stamps.some((stamp) => stamp.wordIndex === run.selectedWord)) {
    run.feedback = `“${word}” is already filed.`;
    run.feedbackKind = 'warn';
    return run;
  }
  const [a, b] = run.selectedCards;
  const check = pairValid(board, word, a, b);
  if (!check.ok) {
    run.feedback = check.reason;
    run.feedbackKind = 'warn';
    return run;
  }
  run.stamps.push({ word, wordIndex: run.selectedWord, cards: [a, b], senses: check.senses });
  run.selectedWord = null;
  run.selectedCards = [];
  const rest = unfiledCards(run);
  if (rest.length === 0) {
    run.feedback = `Board filed: ${word} — ${check.senses[0]} + ${check.senses[1]}.`;
    run.feedbackKind = 'good';
    return run;
  }
  const otherIndex = 1 - run.stamps[run.stamps.length - 1].wordIndex;
  const otherWord = board.words[otherIndex];
  if (!remainingPairExists(board, otherWord, rest)) {
    const needed = [a, b].find((c) => board.cards[c].senses[otherWord] !== undefined);
    run.stranded = { word: otherWord, wordIndex: otherIndex, neededCard: needed ?? null };
    run.feedback = strandedFeedback(run);
    run.feedbackKind = 'warn';
  } else {
    run.feedback = `“${word}” filed. One pair to go.`;
    run.feedbackKind = 'good';
  }
  return run;
}

/** Undo the last stamp, keeping the earlier ones. */
export function undoStamp(run) {
  if (run.stamps.length === 0) return run;
  run.stamps.pop();
  run.undos += 1;
  run.selectedWord = null;
  run.selectedCards = [];
  run.stranded = null;
  run.feedback = 'Stamp undone. The pictures are yours again.';
  run.feedbackKind = 'hint';
  return run;
}

/** Is the current board fully filed? */
export function boardSolved(run) {
  return unfiledCards(run).length === 0;
}

/** Advance to the next board, or finish the edition. */
export function nextBoard(run) {
  if (!boardSolved(run)) return run;
  if (run.boardIndex + 1 >= BOARDS_PER_RUN) {
    run.screen = 'done';
    run.feedback = 'Edition complete.';
    run.feedbackKind = 'good';
    return run;
  }
  run.boardIndex += 1;
  run.stamps = [];
  run.selectedWord = null;
  run.selectedCards = [];
  run.focusedPos = 0;
  run.stranded = null;
  run.feedback = TWIST_HINT;
  run.feedbackKind = 'hint';
  return run;
}

/** Start a fresh edition, cycling through unseen boards before repeats. */
export function newEdition() {
  const seed = Math.floor(Math.random() * 4294967296) || 1;
  return createRun(seed, drawRotationEdition());
}

/**
 * Best edition (fewest undos). null means no record yet — a real best of
 * zero undos must not be confused with "never played".
 */
export function readBest() {
  try {
    const raw = window.localStorage.getItem(BEST_KEY);
    if (raw === null) return null;
    const n = Number.parseInt(raw, 10);
    return Number.isInteger(n) && n >= 0 ? n : null;
  } catch {
    return null;
  }
}

export function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best then lasts this visit only.
  }
}
