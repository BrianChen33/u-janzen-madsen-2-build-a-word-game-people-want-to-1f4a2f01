// Boot and input: the stage is a fixed 768x480 that scales to the window;
// the game itself is clicks and keys on the DOM, no animation loop needed.
// ?seed=N replays one edition. ?shot=cover|mistake|final stages that scene
// through the game's own transitions instead of running the game, paints it
// twice and sets window.__shotReady for a screenshot.
import { STAGE, WORD_KEYS } from './config.js';
import {
  boardSolved,
  createRun,
  currentBoard,
  newEdition,
  nextBoard,
  readBest,
  saveBest,
  stampPair,
  strandedFeedback,
  TWIST_HINT,
  undoStamp,
  unfiledCards,
} from './state.js';
import { buildBoardDom, focusCard, render } from './render.js';
import { stageShot } from './shots.js';

const stage = document.getElementById('stage');
const status = document.getElementById('status');
const helpButton = document.getElementById('helpButton');
const helpClose = document.getElementById('helpClose');

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 0;

let run = createRun(seed);

function fitStage() {
  const scale = Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height);
  stage.style.transform = `scale(${scale})`;
}

function announce(message) {
  status.textContent = message;
}

function repaint() {
  render(run);
}

/** Feedback that always matches the current selection (0, 1 or 2 cards). */
function updateSelectionFeedback() {
  if (run.stranded) return; // the stranded message stays until Undo
  const board = currentBoard(run);
  if (run.selectedWord === null) {
    run.feedback = run.selectedCards.length === 0
      ? TWIST_HINT
      : 'Pick a word for these pictures.';
  } else if (run.selectedCards.length === 0) {
    run.feedback = `“${board.words[run.selectedWord]}” picked. Choose two pictures it names in two different senses.`;
  } else if (run.selectedCards.length === 1) {
    run.feedback = 'One picture selected. Choose one more.';
  } else {
    run.feedback = 'Two pictures selected. Stamp pair?';
  }
  run.feedbackKind = 'hint';
}

function pickWord(wordIndex) {
  if (run.screen !== 'play') return;
  const board = currentBoard(run);
  if (run.stamps.some((stamp) => stamp.wordIndex === wordIndex)) {
    run.feedback = `“${board.words[wordIndex]}” is already filed.`;
    run.feedbackKind = 'hint';
    repaint();
    return;
  }
  run.selectedWord = run.selectedWord === wordIndex ? null : wordIndex;
  // A word pick keeps the pictures already selected: the player may pick
  // pictures first and the word second.
  updateSelectionFeedback();
  repaint();
}

function toggleCard(cardIndex) {
  if (run.screen !== 'play' || boardSolved(run)) return;
  if (!unfiledCards(run).includes(cardIndex)) return;
  run.focusedPos = run.layouts[run.boardIndex].indexOf(cardIndex);
  const at = run.selectedCards.indexOf(cardIndex);
  if (at >= 0) run.selectedCards.splice(at, 1);
  else if (run.selectedCards.length < 2) run.selectedCards.push(cardIndex);
  else run.selectedCards = [run.selectedCards[1], cardIndex];
  // A stale invalid-stamp warning clears as soon as the selection changes.
  updateSelectionFeedback();
  repaint();
}

function toggleCardAtPos(pos) {
  toggleCard(run.layouts[run.boardIndex][pos]);
}

function doStamp() {
  if (run.screen !== 'play') return;
  if (boardSolved(run)) return;
  if (run.stranded) {
    // The stranded message stays visible until Undo; a further stamp
    // attempt must not overwrite it with a different warning.
    run.feedback = strandedFeedback(run);
    run.feedbackKind = 'warn';
    repaint();
    return;
  }
  stampPair(run);
  repaint();
}

function doUndo() {
  if (run.screen !== 'play') return;
  undoStamp(run);
  repaint();
}

function doNext() {
  if (run.screen !== 'play') return;
  nextBoard(run);
  if (run.screen === 'done') {
    const best = readBest();
    if (best === null || run.undos < best) saveBest(run.undos);
    announce('Edition complete. 8 pairs filed.');
  }
  repaint();
}

function doAgain() {
  run = newEdition();
  repaint();
  announce('A new edition. Board 1 of 4.');
}

function toggleHelp() {
  if (run.screen === 'help') {
    run.screen = run.helpReturn ?? 'play';
    repaint();
    helpButton.focus();
    return;
  }
  if (run.screen === 'play' || run.screen === 'done') {
    run.helpReturn = run.screen;
    run.screen = 'help';
    repaint();
    helpClose.focus();
  }
}

function onCardFocus(pos) {
  run.focusedPos = pos;
}

buildBoardDom(toggleCard, pickWord, onCardFocus);

document.getElementById('stampButton').addEventListener('click', doStamp);
document.getElementById('undoButton').addEventListener('click', doUndo);
document.getElementById('nextButton').addEventListener('click', doNext);
helpButton.addEventListener('click', toggleHelp);
helpClose.addEventListener('click', toggleHelp);
document.getElementById('againButton').addEventListener('click', doAgain);

document.addEventListener('keydown', (event) => {
  // One owner per keypress: modifier combinations never reach the game,
  // and a held key never repeats an action (arrows may repeat to move).
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === '?' || (event.key === '/' && event.shiftKey)) {
    event.preventDefault();
    toggleHelp();
    return;
  }
  if (event.key === 'Escape') {
    if (run.screen === 'help') toggleHelp();
    return;
  }
  if (run.screen !== 'play') return;
  if (WORD_KEYS.includes(event.key)) {
    if (event.repeat) return;
    pickWord(Number(event.key) - 1);
    return;
  }
  if (event.key === 'z' || event.key === 'Z') {
    if (event.repeat) return;
    doUndo();
    return;
  }
  if (event.key === 'Enter') {
    if (event.repeat) return;
    const onCard = event.target instanceof HTMLButtonElement
      && event.target.classList.contains('card');
    if (onCard && boardSolved(run)) {
      // A solved board has no live card: Enter advances instead of toggling.
      event.preventDefault();
      doNext();
      return;
    }
    if (onCard && run.selectedWord !== null && run.selectedCards.length === 2) {
      // Two pictures selected on a card: Enter stamps, and preventDefault
      // stops the button's own click so the pair is stamped exactly once.
      event.preventDefault();
      doStamp();
      return;
    }
    // Any other focused button already fires its own click on Enter.
    if (event.target instanceof HTMLButtonElement) return;
    event.preventDefault();
    if (boardSolved(run)) doNext();
    else doStamp();
    return;
  }
  if (event.key === ' ') {
    // Same for Space: a focused button already fires its own click.
    if (event.target instanceof HTMLButtonElement) return;
    event.preventDefault();
    toggleCardAtPos(run.focusedPos);
    return;
  }
  if (event.key.startsWith('Arrow')) {
    event.preventDefault();
    // Move through the visible 2x2 grid, clamping at the edges (no wrap).
    const pos = run.focusedPos;
    const row = Math.floor(pos / 2);
    const col = pos % 2;
    let next = pos;
    if (event.key === 'ArrowLeft') next = row * 2 + Math.max(0, col - 1);
    if (event.key === 'ArrowRight') next = row * 2 + Math.min(1, col + 1);
    if (event.key === 'ArrowUp') next = Math.max(0, row - 1) * 2 + col;
    if (event.key === 'ArrowDown') next = Math.min(1, row + 1) * 2 + col;
    run.focusedPos = next;
    focusCard(next);
  }
});

window.addEventListener('resize', fitStage);
fitStage();

if (shot) {
  stageShot(shot, run, {
    pickWord,
    toggleCard,
    stamp: doStamp,
    next: doNext,
    undo: doUndo,
  });
  repaint();
  let painted = 0;
  (function paint() {
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }());
} else {
  repaint();
  announce('Double Booked. Pick a word, then two pictures it names in two different senses.');
}
