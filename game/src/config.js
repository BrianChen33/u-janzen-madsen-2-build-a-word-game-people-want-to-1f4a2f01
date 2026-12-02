// Stage size, palette and the numbers the game logic shares. Layout lives
// in style.css and the drawings in draw.js; this file only holds the shared
// numbers, so a colour here may still be repeated where CSS owns it.
// The stage is a fixed 768x480 logical area; the page scales it to the
// window, so no rule below depends on the screen size. Colours: warm paper,
// dark ink, and one stamp colour plus one stamp shape per word, so a stamped
// pair reads even when shrunk.

export const STAGE = { width: 768, height: 480 };

export const PALETTE = {
  paper: '#f6efdd',
  paperCard: '#fffaf0',
  ink: '#26221a',
  muted: '#6f675a',
  line: '#d8cdb4',
  accent: '#8a6d2b',
  // Word A (first ticket): round stamp, deep teal.
  wordA: '#0f766e',
  wordASoft: '#d9efe9',
  // Word B (second ticket): square stamp, brick red.
  wordB: '#b3402a',
  wordBSoft: '#f6ddd6',
  // Selection and feedback.
  select: '#2b5ea7',
  good: '#2e7d32',
  warn: '#9c6a00',
  stampInk: '#3d3428',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const FONT_SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** How many boards one edition runs, and how many pairs that files. */
export const BOARDS_PER_RUN = 4;
export const PAIRS_PER_BOARD = 2;

/** Keyboard: which keys pick the two word tickets. */
export const WORD_KEYS = ['1', '2'];

/** Where the best edition (fewest undos) is kept between visits. */
export const BEST_KEY = 'double-booked.best-undos';
