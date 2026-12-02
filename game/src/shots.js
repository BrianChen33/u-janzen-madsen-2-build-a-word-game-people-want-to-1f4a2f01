// Screenshot staging: ?shot=cover|mistake|final paints one fixed scene by
// playing the game's own transitions (pickWord / toggleCard / stamp / next),
// so the submitted screenshots are real renders of the app's own code —
// including the live feedback a player actually sees. main.js paints twice,
// then sets window.__shotReady for the screenshot tool.
//
// Every shot uses the curated first edition with the curated board-1 layout,
// so it does not depend on the ?seed value. An unknown shot name falls back
// to ordinary play with a console warning instead of throwing.
import { completeAssignments } from './rules.js';
import { createRun, currentBoard } from './state.js';

/** Stamp both words of the current board, using the rules to find the pair. */
function solveBoard(run, actions) {
  const board = currentBoard(run);
  const solution = completeAssignments(board)[0];
  for (let wordIndex = 0; wordIndex < 2; wordIndex += 1) {
    const pair = solution[board.words[wordIndex]];
    actions.pickWord(wordIndex);
    actions.toggleCard(pair[0]);
    actions.toggleCard(pair[1]);
    actions.stamp();
  }
}

/**
 * Put the run into the named scene. Returns the run.
 * - cover: board one, the second word's pair selected but not yet stamped —
 *   the decision the whole game turns on.
 * - mistake: board one, the first word stamped on a locally valid pair that
 *   strands the other word — the recoverable mistake that teaches the game.
 * - final: the fourth board solved and the edition complete.
 */
export function stageShot(name, run, actions) {
  // Reset to the curated first edition, identity layouts, fresh state.
  const staged = createRun(0);
  staged.layouts = [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2, 3]];
  Object.assign(run, staged);
  if (name === 'cover') {
    const board = currentBoard(run);
    const solution = completeAssignments(board)[0];
    const pair = solution[board.words[1]];
    actions.pickWord(1);
    actions.toggleCard(pair[0]);
    actions.toggleCard(pair[1]);
    return run;
  }
  if (name === 'mistake') {
    const board = currentBoard(run);
    const first = board.words[0];
    const second = board.words[1];
    const solo = board.cards
      .map((c, i) => (c.senses[first] && !c.senses[second] ? i : -1))
      .filter((i) => i >= 0);
    const shared = board.cards.findIndex((c) => c.senses[first] && c.senses[second]);
    for (const s of solo) {
      actions.pickWord(0);
      actions.toggleCard(s);
      actions.toggleCard(shared);
      actions.stamp();
      if (run.stranded) return run;
      actions.undo();
    }
    throw new Error('no trap first stamp found for the cover board');
  }
  if (name === 'final') {
    for (let b = 0; b < 4; b += 1) {
      solveBoard(run, actions);
      if (b === 3) run.undos = 1;
      actions.next();
    }
    return run;
  }
  console.warn(`unknown shot: ${name}; playing normally`);
  return run;
}
