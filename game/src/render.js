// The presentation: builds the cards and tickets once, then repaints them
// from the run's state. Illustrations are drawn once per board (and once
// for the How to Play example); everything else is text and classes, so the
// game stays crisp when the stage is scaled or shrunk to a contact sheet.
import { BOARDS_PER_RUN, PAIRS_PER_BOARD } from './config.js';
import { drawArt } from './draw.js';
import { currentBoard, pairsFiled, unfiledCards } from './state.js';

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

/** Build the four card buttons and two ticket buttons once. */
export function buildBoardDom(onCardClick, onTicketClick) {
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
    button.setAttribute('aria-label', `${card.gloss}${stamp ? `, filed under ${stamp.word}` : ''}`);
  });
  board.words.forEach((word, w) => {
    const button = ticketButtons[w];
    button.querySelector('.word').textContent = word;
    button.classList.toggle('selected', run.selectedWord === w);
    const filled = run.stamps.filter((stamp) => stamp.wordIndex === w).length;
    button.querySelectorAll('.box').forEach((box, b) => {
      box.classList.toggle('filled', b < filled);
    });
  });
  boardLabel.textContent = `Board ${run.boardIndex + 1}/${BOARDS_PER_RUN}`;
  pairsLabel.textContent = `Pairs filed: ${pairsFiled(run)}/${BOARDS_PER_RUN * PAIRS_PER_BOARD}`;
  feedbackEl.textContent = run.feedback;
  feedbackEl.className = `feedback ${run.feedbackKind}`;
  stampButton.disabled = run.selectedWord === null || run.selectedCards.length !== 2 || solved;
  undoButton.disabled = run.stamps.length === 0;
  nextButton.hidden = !solved || run.screen !== 'play';
  stampButton.hidden = solved;
  helpOverlay.hidden = run.screen !== 'help';
  doneOverlay.hidden = run.screen !== 'done';
  if (run.screen === 'done') {
    doneBest.textContent = run.undos === 0
      ? 'Not a single undo — a clean edition.'
      : `Undos used: ${run.undos}. A clean edition uses none.`;
  }
  statusEl.textContent = `${boardLabel.textContent}. ${run.feedback}`;
}

/** Move keyboard focus to one card (arrow-key navigation). */
export function focusCard(index) {
  cardButtons[index]?.focus();
}
