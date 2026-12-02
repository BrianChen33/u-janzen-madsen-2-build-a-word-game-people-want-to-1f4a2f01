// The run's state: which boards this edition drew, which pairs are filed,
// what is selected, and which screen is showing. Pure data plus the small
// transitions; rendering lives in render.js, the rules in rules.js.
import { BOARDS_PER_RUN } from './config.js';
import { boardsOfTier, firstEditionBoards, TIERS } from './boards.js';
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

/** Draw one board per tier. Seed 0 (the default) is the curated first edition. */
export function drawEdition(seed) {
  if (seed === 0) return firstEditionBoards();
  const rng = mulberry32(seed);
  const boards = [];
  for (let tier = 1; tier <= TIERS; tier += 1) {
    const tierBoards = boardsOfTier(tier);
    boards.push(tierBoards[Math.floor(rng() * tierBoards.length)]);
  }
  return boards;
}

export function createRun(seed) {
  return {
    seed,
    boards: drawEdition(seed),
    boardIndex: 0,
    // stamps: [{ word, wordIndex, cards: [i, j], senses: [a, b] }]
    stamps: [],
    selectedWord: null,
    selectedCards: [],
    focusedCard: 0,
    feedback: 'Pick a word, then two pictures it names in two different senses.',
    feedbackKind: 'hint',
    undos: 0,
    screen: 'play', // 'play' | 'help' | 'done'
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

/** Try to stamp the selected word on the two selected cards. */
export function stampPair(run) {
  const board = currentBoard(run);
  if (run.selectedWord === null || run.selectedCards.length !== 2) return run;
  const word = board.words[run.selectedWord];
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
    run.feedback = `Board filed: ${word} names ${board.cards[a].gloss.toLowerCase()} and ${board.cards[b].gloss.toLowerCase()} in two senses.`;
    run.feedbackKind = 'good';
    return run;
  }
  const otherWord = board.words[1 - run.stamps[run.stamps.length - 1].wordIndex];
  if (!remainingPairExists(board, otherWord, rest)) {
    run.feedback = `No pair left for “${otherWord}” — undo the stamp and try the other pairing.`;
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
  run.focusedCard = 0;
  run.feedback = 'Pick a word, then two pictures it names in two different senses.';
  run.feedbackKind = 'hint';
  return run;
}

/** Start a fresh edition with a new random draw. */
export function newEdition() {
  return createRun(Math.floor(Math.random() * 4294967296) || 1);
}
