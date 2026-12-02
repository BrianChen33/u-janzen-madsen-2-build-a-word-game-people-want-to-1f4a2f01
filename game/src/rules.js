// The rules, as pure functions over a board: no answer key anywhere. A pair
// is valid when the word naturally names both pictures in two different
// senses; a board is complete when every card is filed under such a pair.
// This is what the How to Play screen promises, so it is also what the
// game enforces — any complete assignment that satisfies the rules counts.

/** The sense a word has for a card, or null when the word does not name it. */
export function senseFor(card, word) {
  return card.senses[word] ?? null;
}

/**
 * Is this pair a valid stamp? Returns { ok, reason, senses }. A pair fails
 * when the word does not name one of the cards, or when both cards use the
 * word in the same sense ("two different pictures of musical groups would
 * both use the same meaning of BAND").
 */
export function pairValid(board, word, cardA, cardB) {
  const senseA = senseFor(board.cards[cardA], word);
  const senseB = senseFor(board.cards[cardB], word);
  if (senseA === null) {
    return { ok: false, reason: `“${word}” does not name “${board.cards[cardA].gloss}”.`, senses: null };
  }
  if (senseB === null) {
    return { ok: false, reason: `“${word}” does not name “${board.cards[cardB].gloss}”.`, senses: null };
  }
  if (senseA === senseB) {
    return { ok: false, reason: `Both pictures use “${word}” to mean ${senseA}. Give it two different meanings.`, senses: null };
  }
  return { ok: true, reason: null, senses: [senseA, senseB] };
}

/**
 * Can the remaining cards still form a valid pair for the remaining word?
 * After a first stamp, the board is stranded when they cannot.
 */
export function remainingPairExists(board, word, remainingCards) {
  if (remainingCards.length !== 2) return false;
  return pairValid(board, word, remainingCards[0], remainingCards[1]).ok;
}

/** Every complete assignment of a board: word A on two cards, word B on the other two. */
export function completeAssignments(board) {
  const [wordA, wordB] = board.words;
  const found = [];
  const cards = [0, 1, 2, 3];
  for (let i = 0; i < 4; i += 1) {
    for (let j = i + 1; j < 4; j += 1) {
      const pairA = [cards[i], cards[j]];
      const rest = cards.filter((c) => c !== i && c !== j);
      if (pairValid(board, wordA, pairA[0], pairA[1]).ok
        && pairValid(board, wordB, rest[0], rest[1]).ok) {
        found.push({ [wordA]: pairA, [wordB]: rest });
      }
    }
  }
  return found;
}

/**
 * The trap exists when some valid first stamp strands the other word:
 * a locally correct pair that leaves no pair for the remaining word.
 */
export function trapExists(board) {
  const [wordA, wordB] = board.words;
  for (const word of [wordA, wordB]) {
    const other = word === wordA ? wordB : wordA;
    for (let i = 0; i < 4; i += 1) {
      for (let j = i + 1; j < 4; j += 1) {
        if (!pairValid(board, word, i, j).ok) continue;
        const rest = [0, 1, 2, 3].filter((c) => c !== i && c !== j);
        if (!remainingPairExists(board, other, rest)) return true;
      }
    }
  }
  return false;
}
