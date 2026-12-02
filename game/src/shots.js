// Screenshot staging: ?shot=cover|mistake|final (with &seed=N) paints one
// fixed scene instead of running the game, so the submitted screenshots are
// real renders of the app's own code. main.js paints twice, then sets
// window.__shotReady for the screenshot tool.

/**
 * Put the run into the named scene. Returns the run.
 * - cover: board one, RING selected, the wedding jewel and the boxing ring
 *   highlighted, just before stamping.
 * - mistake: board one, BAND stamped on the musicians and the wedding jewel,
 *   leaving no pair for RING — the recoverable mistake that teaches the game.
 * - final: the fourth board solved and the edition complete.
 */
export function stageShot(name, run) {
  if (name === 'cover') {
    run.boardIndex = 0;
    run.stamps = [];
    run.selectedWord = 1;
    run.selectedCards = [1, 2];
    run.feedback = '“RING” fits both pictures — stamp it.';
    run.feedbackKind = 'good';
    return run;
  }
  if (name === 'mistake') {
    run.boardIndex = 0;
    run.stamps = [{
      word: 'BAND',
      wordIndex: 0,
      cards: [0, 1],
      senses: ['musical ensemble', 'jewelry'],
    }];
    run.selectedWord = null;
    run.selectedCards = [];
    run.feedback = 'No pair left for “RING” — undo the stamp and try the other pairing.';
    run.feedbackKind = 'warn';
    return run;
  }
  if (name === 'final') {
    run.boardIndex = 3;
    run.stamps = [
      {
        word: 'PEN',
        wordIndex: 0,
        cards: [0, 1],
        senses: ['writing instrument', 'an enclosure'],
      },
      {
        word: 'STY',
        wordIndex: 1,
        cards: [2, 3],
        senses: ['a pig’s pen', 'eyelid swelling'],
      },
    ];
    run.selectedWord = null;
    run.selectedCards = [];
    run.undos = 1;
    run.screen = 'done';
    run.feedback = 'Edition complete.';
    run.feedbackKind = 'good';
    return run;
  }
  throw new Error(`unknown shot: ${name}`);
}
