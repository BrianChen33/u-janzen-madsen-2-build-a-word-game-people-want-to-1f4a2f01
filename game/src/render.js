// The presentation: builds the cards and tickets once, then repaints them
// from the run's state. Illustrations are drawn once per board (and once
// for the How to Play example); everything else is text and classes, so the
// game stays crisp when the stage is scaled or shrunk to a contact sheet.
import { BOARDS_PER_RUN, PAIRS_PER_BOARD } from './config.js';
import { drawArt } from './draw.js';
import { currentBoard, pairsFiled, readBest, unfiledCards } from './state.js';

const grid = document.getElementById('cardGrid');
const ticketsEl = document.getElementById('tickets');
const feedbackEl = document.getElementById('feedback');
const boardLabel = document.getElementById('boardLabel');
const pairsLabel = document.getElementById('pairsLabel');
const stampButton = document.getElementById('stampButton');
const undoButton = document.getElementById('undoButton');
const nextButton = document.getElementById('nextButton');
const helpOverlay = document.getElementById('helpOverlay');
const doneOverlay = document.getElementById('doneOverlay');
const doneBest = document.getElementById('doneBest');
const statusEl = document.getElementById('status');

let cardButtons = [];
let ticketButtons = [];
let lastBoardId = null;
let lastHelpDrawn = false;

// The dashed keyboard cursor only appears after keyboard input, never
// after a mouse click.
let lastInputWasKeyboard = false;
document.addEventListener('keydown', () => { lastInputWasKeyboard = true; }, true);
document.addEventListener('mousedown', () => { lastInputWasKeyboard = false; }, true);

/**
 * Build the four card buttons and two ticket buttons once. Cards are
 * reordered in the DOM per board from run.layouts; each button keeps its
 * card index in dataset.card. onCardFocus(pos) reports the display position
 * (0-3) when a card takes keyboard focus, so Tab focus and the stored
 * keyboard cursor never drift apart.
 */
export function buildBoardDom(onCardClick, onTicketClick, onCardFocus) {
  grid.innerHTML = '';
  ticketsEl.innerHTML = '';
  cardButtons = [];
  ticketButtons = [];
  for (let i = 0; i < 4; i += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card';
    button.dataset.card = String(i);
    button.innerHTML = '<canvas width="232" height="100"></canvas>'
      + '<p class="gloss"></p><span class="stamp" hidden></span>';
    button.addEventListener('click', () => onCardClick(i));
    button.addEventListener('focus', () => {
      if (lastInputWasKeyboard) button.classList.add('kbd-focus');
      if (onCardFocus) onCardFocus(Array.from(grid.children).indexOf(button));
    });
    button.addEventListener('blur', () => button.classList.remove('kbd-focus'));
    grid.appendChild(button);
    cardButtons.push(button);
  }
  for (let w = 0; w < 2; w += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `ticket word-${w === 0 ? 'a' : 'b'}`;
    button.dataset.word = String(w);
    button.innerHTML = '<span class="word"></span>'
      + '<span class="boxes"><span class="box"></span><span class="box"></span></span>'
      + `<span class="key">${w + 1}</span>`;
    button.addEventListener('click', () => onTicketClick(w));
    ticketsEl.appendChild(button);
    ticketButtons.push(button);
  }
  // The How to Play example: one word, two senses.
  if (!lastHelpDrawn) {
    drawArt(document.getElementById('helpCraneBird'), 'cranebird');
    drawArt(document.getElementById('helpTowerCrane'), 'towercrane');
    lastHelpDrawn = true;
  }
}

function stampOf(run, cardIndex) {
  return run.stamps.find((stamp) => stamp.cards.includes(cardIndex)) ?? null;
}

/** Repaint everything from the run's state. */
export function render(run) {
  const board = currentBoard(run);
  const solved = unfiledCards(run).length === 0;
  if (board.id !== lastBoardId) {
    lastBoardId = board.id;
    board.cards.forEach((card, i) => {
      const canvas = cardButtons[i].querySelector('canvas');
      drawArt(canvas, card.art);
      cardButtons[i].querySelector('.gloss').textContent = card.gloss;
    });
    // Cards sit in the DOM in layout order, so the visible grid is the
    // layout. Reorder only when the board changes: re-appending on every
    // repaint would drop keyboard focus from the focused card.
    run.layouts[run.boardIndex].forEach((cardIndex) => grid.appendChild(cardButtons[cardIndex]));
    if (lastInputWasKeyboard) focusCard(run.focusedPos);
  }
  board.cards.forEach((card, i) => {
    const button = cardButtons[i];
    const stamp = stampOf(run, i);
    button.classList.toggle('selected', run.selectedCards.includes(i));
    button.classList.toggle('filed', stamp !== null);
    const stampEl = button.querySelector('.stamp');
    if (stamp) {
      const sense = stamp.senses[stamp.cards.indexOf(i)];
      stampEl.hidden = false;
      stampEl.className = `stamp word-${stamp.wordIndex === 0 ? 'a' : 'b'}`;
      stampEl.innerHTML = '';
      const wordNode = document.createTextNode(stamp.word);
      const senseNode = document.createElement('small');
      senseNode.textContent = sense;
      stampEl.append(wordNode, senseNode);
    } else {
      stampEl.hidden = true;
    }
    button.setAttribute('aria-pressed', run.selectedCards.includes(i) ? 'true' : 'false');
    button.setAttribute('aria-disabled', stamp !== null ? 'true' : 'false');
    button.setAttribute('aria-label', stamp
      ? `${card.gloss}, filed under ${stamp.word} (${stamp.senses[stamp.cards.indexOf(i)]})`
      : card.gloss);
  });
  board.words.forEach((word, w) => {
    const button = ticketButtons[w];
    button.querySelector('.word').textContent = word;
    button.classList.toggle('selected', run.selectedWord === w);
    const filed = run.stamps.some((stamp) => stamp.wordIndex === w);
    // One stamp files both pictures, so a filed ticket fills both boxes.
    const filled = filed ? 2 : 0;
    button.querySelectorAll('.box').forEach((box, b) => {
      box.classList.toggle('filled', b < filled);
    });
    button.classList.toggle('filed', filed);
    button.disabled = filed;
  });
  boardLabel.textContent = `Board ${run.boardIndex + 1}/${BOARDS_PER_RUN}`;
  pairsLabel.textContent = `Pairs filed: ${pairsFiled(run)}/${BOARDS_PER_RUN * PAIRS_PER_BOARD}`;
  feedbackEl.textContent = run.feedback;
  feedbackEl.className = `feedback ${run.feedbackKind}`;
  stampButton.disabled = run.selectedWord === null || run.selectedCards.length !== 2 || solved;
  undoButton.disabled = run.stamps.length === 0 || run.screen !== 'play';
  nextButton.hidden = !solved || run.screen !== 'play';
  nextButton.textContent = run.boardIndex + 1 >= BOARDS_PER_RUN ? 'Finish edition' : 'Next board';
  stampButton.hidden = solved;
  helpOverlay.hidden = run.screen !== 'help';
  doneOverlay.hidden = run.screen !== 'done';
  if (run.screen === 'done') {
    const best = readBest();
    const bestText = best === null ? 'No best yet.' : `Best: ${best} undo${best === 1 ? '' : 's'}.`;
    doneBest.textContent = run.undos === 0
      ? `Not a single undo — a clean edition. ${best === 0 ? 'That is the best there is.' : bestText}`
      : `Undos used: ${run.undos}. ${bestText} A clean edition uses none.`;
  }
  statusEl.textContent = `${boardLabel.textContent}. ${run.feedback}`;
}

/** Move keyboard focus to one card by display position (0-3). */
export function focusCard(pos) {
  grid.children[pos]?.focus();
}
