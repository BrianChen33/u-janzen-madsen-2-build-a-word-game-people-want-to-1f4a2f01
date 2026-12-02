// Boot and input: the stage is a fixed 768x480 that scales to the window;
// the game itself is clicks and keys on the DOM, no animation loop needed.
// ?seed=N replays one edition. ?shot=cover|mistake|final (with &seed=N)
// stages that scene instead of running the game, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, STAGE, WORD_KEYS } from './config.js';
import {
  boardSolved,
  createRun,
  currentBoard,
  newEdition,
  nextBoard,
  stampPair,
  undoStamp,
  unfiledCards,
} from './state.js';
import { buildBoardDom, focusCard, render } from './render.js';
import { stageShot } from './shots.js';

const stage = document.getElementById('stage');
const status = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 0;

let run = createRun(seed);

function fitStage() {
  const scale = Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height);
  stage.style.transform = `scale(${scale})`;
}

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best then lasts this visit only.
  }
}

function announce(message) {
  status.textContent = message;
}

function repaint() {
  render(run);
}

function pickWord(wordIndex) {
  if (run.screen !== 'play') return;
  run.selectedWord = run.selectedWord === wordIndex ? null : wordIndex;
  run.selectedCards = [];
  const board = currentBoard(run);
  run.feedback = run.selectedWord === null
    ? 'Pick a word, then two pictures it names in two different senses.'
    : `“${board.words[wordIndex]}” picked. Now choose two pictures it names in two different senses.`;
  run.feedbackKind = 'hint';
  repaint();
}

function toggleCard(cardIndex) {
  if (run.screen !== 'play' || boardSolved(run)) return;
  if (!unfiledCards(run).includes(cardIndex)) return;
  run.focusedCard = cardIndex;
  const at = run.selectedCards.indexOf(cardIndex);
  if (at >= 0) run.selectedCards.splice(at, 1);
  else if (run.selectedCards.length < 2) run.selectedCards.push(cardIndex);
  else run.selectedCards = [run.selectedCards[1], cardIndex];
  repaint();
}

function doStamp() {
  if (run.screen !== 'play') return;
  if (boardSolved(run)) return;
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
    if (best === 0 || run.undos < best) saveBest(run.undos);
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
  if (run.screen === 'help') run.screen = 'play';
  else if (run.screen === 'play') run.screen = 'help';
  repaint();
}

buildBoardDom(toggleCard, pickWord);

document.getElementById('stampButton').addEventListener('click', doStamp);
document.getElementById('undoButton').addEventListener('click', doUndo);
document.getElementById('nextButton').addEventListener('click', doNext);
document.getElementById('helpButton').addEventListener('click', toggleHelp);
document.getElementById('helpClose').addEventListener('click', toggleHelp);
document.getElementById('againButton').addEventListener('click', doAgain);

document.addEventListener('keydown', (event) => {
  if (event.key === '?' || (event.key === '/' && event.shiftKey)) {
    toggleHelp();
    return;
  }
  if (event.key === 'Escape' && run.screen === 'help') {
    toggleHelp();
    return;
  }
  if (run.screen !== 'play') return;
  if (WORD_KEYS.includes(event.key)) {
    pickWord(Number(event.key) - 1);
    return;
  }
  if (event.key === 'z' || event.key === 'Z') {
    doUndo();
    return;
  }
  if (event.key === 'Enter') {
    if (boardSolved(run)) doNext();
    else doStamp();
    return;
  }
  if (event.key === ' ') {
    event.preventDefault();
    toggleCard(run.focusedCard);
    return;
  }
  const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 };
  if (event.key in moves) {
    event.preventDefault();
    run.focusedCard = (run.focusedCard + moves[event.key] + 4) % 4;
    focusCard(run.focusedCard);
  }
});

window.addEventListener('resize', fitStage);
fitStage();

if (shot) {
  stageShot(shot, run);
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
