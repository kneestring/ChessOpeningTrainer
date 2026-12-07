const openings = [
  {
    id: 'italian',
    name: 'Italian Game',
    defaultSide: 'w',
    start: [
      ['e2', 'e4', 'e4', 'Claim space in the center with your king’s pawn.'],
      ['e7', 'e5', 'e5', 'Match White’s claim on the center.'],
      ['g1', 'f3', 'Nf3', 'Develop your knight and attack the e5 pawn.'],
      ['b8', 'c6', 'Nc6', 'Develop your knight and defend the e5 pawn.'],
      ['f1', 'c4', 'Bc4', 'Develop the bishop to put pressure on f7.'],
    ],
    lines: [
      {
        id: 'giuoco-piano',
        name: 'Giuoco Piano',
        description: {
          w: 'Develop quickly and point your bishop at f7, a square guarded only by Black’s king.',
          b: 'Match White’s claim on the center and develop your kingside pieces.',
        },
        moves: [
          ['f8', 'c5', 'Bc5', 'Develop the bishop and put pressure on f2.'],
          ['c2', 'c3', 'c3', 'Prepare d4 with support from your c-pawn.'],
          ['g8', 'f6', 'Nf6', 'Develop your knight and attack the e4 pawn.'],
          ['d2', 'd4', 'd4', 'Challenge Black’s pawn in the center.'],
        ],
      },
      {
        id: 'pianissimo',
        name: 'Giuoco Pianissimo',
        description: {
          w: 'Support e4 with d3, castle early, and prepare a later d4 push.',
          b: 'Develop your kingside pieces, defend e5, and castle.',
        },
        moves: [
          ['f8', 'c5', 'Bc5', 'Develop the bishop and put pressure on f2.'],
          ['d2', 'd3', 'd3', 'Support e4 and open a path for your other bishop.'],
          ['g8', 'f6', 'Nf6', 'Develop your knight and clear the way to castle.'],
          ['e1', 'g1', 'O-O', 'Castle kingside by moving your king to g1.', ['h1', 'f1']],
          ['d7', 'd6', 'd6', 'Support e5 and open a path for your other bishop.'],
          ['c2', 'c3', 'c3', 'Prepare a later d4 push and give your bishop a retreat on c2.'],
          ['e8', 'g8', 'O-O', 'Castle kingside by moving your king to g8.', ['h8', 'f8']],
        ],
      },
      {
        id: 'two-knights',
        name: 'Two Knights Defense',
        description: {
          w: 'Combine your bishop and knight to attack f7, then give check on b5.',
          b: 'Meet the attack on f7 with d5, then drive the bishop away from c4.',
        },
        moves: [
          ['g8', 'f6', 'Nf6', 'Develop your second knight and attack e4.'],
          ['f3', 'g5', 'Ng5', 'Join your bishop in attacking f7.'],
          ['d7', 'd5', 'd5', 'Block the bishop’s route to f7 and challenge e4.'],
          ['e4', 'd5', 'exd5', 'Capture the d5 pawn with support from your bishop on c4.'],
          ['c6', 'a5', 'Na5', 'Attack the bishop on c4 with your knight.'],
          ['c4', 'b5', 'Bb5+', 'Move the attacked bishop to b5 with check.'],
          ['c7', 'c6', 'c6', 'Block the check and attack the bishop.'],
        ],
      },
    ],
  },
  {
    id: 'queens-gambit',
    name: 'Queen’s Gambit',
    defaultSide: 'w',
    start: [
      ['d2', 'd4', 'd4', 'Take space in the center with your queen’s pawn.'],
      ['d7', 'd5', 'd5', 'Take space and meet White’s claim on the center.'],
      ['c2', 'c4', 'c4', 'Offer your c-pawn and challenge the pawn on d5.'],
    ],
    lines: [
      {
        id: 'declined',
        name: 'Queen’s Gambit Declined',
        description: {
          w: 'Offer your c-pawn to put pressure on Black’s center, then develop behind your d-pawn.',
          b: 'Support your d5 pawn and develop your kingside knight.',
        },
        moves: [
          ['e7', 'e6', 'e6', 'Support your d5 pawn with the e-pawn.'],
          ['b1', 'c3', 'Nc3', 'Develop the knight and increase pressure on d5.'],
          ['g8', 'f6', 'Nf6', 'Develop your knight and reinforce d5.'],
          ['c1', 'g5', 'Bg5', 'Pin the knight on f6 to Black’s queen.'],
        ],
      },
      {
        id: 'accepted',
        name: 'Queen’s Gambit Accepted',
        description: {
          w: 'Develop your knight, then open the bishop’s diagonal to recover the c4 pawn.',
          b: 'Capture on c4, develop your knight, and challenge the center with c5.',
        },
        moves: [
          ['d5', 'c4', 'dxc4', 'Accept the gambit by capturing the c4 pawn.'],
          ['g1', 'f3', 'Nf3', 'Develop the knight and support your pawn on d4.'],
          ['g8', 'f6', 'Nf6', 'Develop the knight and control e4.'],
          ['e2', 'e3', 'e3', 'Open a path for the bishop to capture on c4.'],
          ['e7', 'e6', 'e6', 'Open a path for your kingside bishop.'],
          ['f1', 'c4', 'Bxc4', 'Recover the pawn while developing your bishop.'],
          ['c7', 'c5', 'c5', 'Challenge White’s center by attacking d4.'],
        ],
      },
      {
        id: 'slav',
        name: 'Slav Defense',
        description: {
          w: 'Develop both knights and use a4 to make the c4 pawn harder to hold.',
          b: 'Support d5 with c6, then develop your light-square bishop to f5.',
        },
        moves: [
          ['c7', 'c6', 'c6', 'Support the d5 pawn while keeping your light-square bishop free.'],
          ['g1', 'f3', 'Nf3', 'Develop the knight and support your pawn on d4.'],
          ['g8', 'f6', 'Nf6', 'Develop the knight and reinforce d5.'],
          ['b1', 'c3', 'Nc3', 'Develop your second knight and increase pressure on d5.'],
          ['d5', 'c4', 'dxc4', 'Capture on c4 and open a diagonal for your bishop.'],
          ['a2', 'a4', 'a4', 'Control b5 so Black has a harder time defending c4 with a pawn.'],
          ['c8', 'f5', 'Bf5', 'Develop the bishop before playing e6.'],
        ],
      },
    ],
  },
  {
    id: 'caro-kann',
    name: 'Caro-Kann Defense',
    defaultSide: 'b',
    start: [
      ['e2', 'e4', 'e4', 'Claim space in the center.'],
      ['c7', 'c6', 'c6', 'Prepare to challenge White’s center with d5.'],
      ['d2', 'd4', 'd4', 'Build a pawn center alongside your e4 pawn.'],
      ['d7', 'd5', 'd5', 'Use your supported d-pawn to attack e4.'],
    ],
    lines: [
      {
        id: 'advance',
        name: 'Caro-Kann Advance Variation',
        description: {
          w: 'Build a pawn center and use your e-pawn to gain space.',
          b: 'Use your c-pawn to support d5 and bring your light-square bishop outside the pawn chain.',
        },
        moves: [
          ['e4', 'e5', 'e5', 'Gain space and restrict Black’s kingside knight.'],
          ['c8', 'f5', 'Bf5', 'Get the bishop outside the pawn chain before playing e6.'],
          ['g1', 'f3', 'Nf3', 'Develop your knight and support d4.'],
          ['e7', 'e6', 'e6', 'Support d5 now that your bishop is developed.'],
        ],
      },
      {
        id: 'exchange',
        name: 'Caro-Kann Exchange Variation',
        description: {
          w: 'Exchange on d5, develop your bishop to d3, and reinforce d4.',
          b: 'Recapture with the c-pawn and develop both knights.',
        },
        moves: [
          ['e4', 'd5', 'exd5', 'Exchange your e-pawn for Black’s d-pawn.'],
          ['c6', 'd5', 'cxd5', 'Recapture with your c-pawn and keep a pawn in the center.'],
          ['f1', 'd3', 'Bd3', 'Develop the bishop and control f5.'],
          ['b8', 'c6', 'Nc6', 'Develop the knight and attack d4.'],
          ['c2', 'c3', 'c3', 'Reinforce the d4 pawn.'],
          ['g8', 'f6', 'Nf6', 'Develop the knight and control e4.'],
        ],
      },
      {
        id: 'classical',
        name: 'Caro-Kann Classical Variation',
        description: {
          w: 'Develop your knight through e4 to g3, then use your h-pawn to gain space.',
          b: 'Exchange on e4 and develop your light-square bishop before playing e6.',
        },
        moves: [
          ['b1', 'c3', 'Nc3', 'Develop your knight and defend e4.'],
          ['d5', 'e4', 'dxe4', 'Capture on e4 and invite White to recapture with the knight.'],
          ['c3', 'e4', 'Nxe4', 'Recapture with the knight and keep a piece in the center.'],
          ['c8', 'f5', 'Bf5', 'Develop the bishop with an attack on the knight.'],
          ['e4', 'g3', 'Ng3', 'Move the knight and attack the bishop on f5.'],
          ['f5', 'g6', 'Bg6', 'Keep the bishop on the diagonal while stepping out of attack.'],
          ['h2', 'h4', 'h4', 'Gain space and prepare to push h5 against the bishop.'],
          ['h7', 'h6', 'h6', 'Give your bishop a retreat square on h7.'],
        ],
      },
    ],
  },
];

const files = 'abcdefgh';
const roles = {p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king'};
const glyphs = {p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚'};
const $ = id => document.getElementById(id);
let opening;
let line;
let moves;
let side;
let positions;
let ply;
let viewedPly;
let selected;
let hintsEnabled = false;
let error;
let replyTimer;
let mode = 'learn';
const squares = [];

function startingPosition() {
  const pieces = {};
  [...files].forEach((file, index) => {
    const role = 'rnbqkbnr'[index];
    pieces[file + '1'] = 'w' + role;
    pieces[file + '2'] = 'wp';
    pieces[file + '7'] = 'bp';
    pieces[file + '8'] = 'b' + role;
  });
  return pieces;
}

function buildBoard() {
  $('board').replaceChildren();
  squares.length = 0;
  const columns = side === 'w' ? files : [...files].reverse().join('');
  const ranks = side === 'w' ? '87654321' : '12345678';
  for (const [row, rank] of [...ranks].entries()) {
    for (const [column, file] of [...columns].entries()) {
      const name = file + rank;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'square';
      button.classList.toggle('dark', (column + row) % 2 === 1);
      const piece = document.createElement('span');
      piece.setAttribute('aria-hidden', 'true');
      button.append(piece);
      for (const [show, kind, value] of [[column === 0, 'rank', rank], [row === 7, 'file', file]]) {
        if (!show) continue;
        const label = document.createElement('span');
        label.className = kind;
        label.textContent = value;
        label.setAttribute('aria-hidden', 'true');
        button.append(label);
      }
      button.tabIndex = squares.length === 0 ? 0 : -1;
      button.dataset.square = name;
      button.addEventListener('click', () => chooseSquare(name));
      squares.push({name, button, piece});
      $('board').append(button);
    }
  }
}

function renderHintArrow(next) {
  const arrow = $('hint-arrow');
  arrow.hidden = !next;
  if (arrow.hidden) return;
  const [from, to] = next;
  const start = squares.findIndex(square => square.name === from);
  const end = squares.findIndex(square => square.name === to);
  const dx = end % 8 - start % 8;
  const dy = Math.floor(end / 8) - Math.floor(start / 8);
  arrow.style.left = (start % 8 + 0.5) * 12.5 + '%';
  arrow.style.top = (Math.floor(start / 8) + 0.5) * 12.5 + '%';
  arrow.style.width = Math.hypot(dx, dy) * 12.5 + '%';
  arrow.style.transform = 'translateY(-50%) rotate(' + Math.atan2(dy, dx) + 'rad)';
}

function render() {
  const reviewing = viewedPly < ply;
  const waitingForReply = replyTimer !== undefined;
  const position = positions[viewedPly];
  const next = moves[viewedPly];
  const complete = !next;
  const firstTurn = ply < 2;
  renderHintArrow(hintsEnabled && !reviewing && !waitingForReply ? next : undefined);
  const last = moves[viewedPly - 1];
  for (const {name, button, piece} of squares) {
    const occupant = position[name];
    piece.textContent = occupant ? glyphs[occupant[1]] : '';
    piece.className = occupant?.[0] === 'w' ? 'piece white' : 'piece';
    button.classList.toggle('selected', name === selected);
    button.classList.toggle('last', Boolean(last?.slice(0, 2).includes(name)));
    button.setAttribute('aria-label', occupant ? `${name}, ${occupant[0] === 'w' ? 'White' : 'Black'} ${roles[occupant[1]]}` : name);
  }
  const toMove = viewedPly % 2 === 0 ? 'White' : 'Black';
  const turn = $('turn');
  turn.textContent = complete ? 'Line complete' : `${toMove} to move`;
  turn.parentElement.classList.toggle('complete', complete);
  $('hint').disabled = reviewing || !next;
  $('hint').setAttribute('aria-pressed', String(hintsEnabled));
  $('previous-move').disabled = viewedPly === 0;
  $('next-move').disabled = !reviewing;
  for (const [index, item] of Array.from($('history').children).entries()) {
    item.firstElementChild.setAttribute('aria-current', index + 1 === viewedPly ? 'step' : 'false');
  }

  let status;
  let detail;
  if (reviewing) {
    status = viewedPly === 0 ? 'Reviewing starting position' : `Reviewing ${moveLabel(viewedPly - 1)}`;
    detail = 'Go to the latest move to resume practice.';
  } else if (complete) {
    status = 'Nicely played!';
    const nextStep = mode === 'learn' ? 'Switch to Recall to play from memory.' : 'Restart or choose another line.';
    detail = `You completed ${line.name}. ${nextStep}`;
  } else if (waitingForReply) {
    status = `${toMove} is replying…`;
    detail = '';
  } else if (error) {
    status = 'Try again';
    detail = hintsEnabled ? `Play ${next[2]}. ${next[3]}` : 'That move isn’t in this practice line.';
  } else if (hintsEnabled || (mode === 'learn' && !firstTurn)) {
    status = `Play ${next[2]}`;
    detail = next[3];
  } else {
    status = 'Your move';
    detail = firstTurn ? '' : 'Play the next move from memory.';
  }
  $('status').parentElement.classList.toggle('error', error);
  $('status').parentElement.classList.toggle('complete', complete);
  if ($('status').textContent !== status) $('status').textContent = status;
  if ($('detail').textContent !== detail) $('detail').textContent = detail;
}

function moveLabel(index) {
  const number = Math.floor(index / 2) + 1;
  const dots = index % 2 === 0 ? '.' : '...';
  return `${number}${dots} ${moves[index][2]}`;
}

function addHistoryMove(index) {
  const item = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'history-move';
  button.setAttribute('aria-label', `View position after ${moveLabel(index)}`);
  if (index % 2 === 0) {
    const number = document.createElement('span');
    number.className = 'move-number';
    number.textContent = `${index / 2 + 1}. `;
    button.append(number);
  }
  button.append(moves[index][2]);
  button.addEventListener('click', () => viewPosition(index + 1));
  item.append(button);
  $('history').append(item);
}

function playMove(position, [from, to, , , rookMove]) {
  const next = {...position, [to]: position[from]};
  delete next[from];
  if (rookMove) {
    const [rookFrom, rookTo] = rookMove;
    next[rookTo] = next[rookFrom];
    delete next[rookFrom];
  }
  return next;
}

function advance() {
  positions.push(playMove(positions[ply], moves[ply]));
  addHistoryMove(ply);
  ply += 1;
  viewedPly = ply;
  selected = null;
  error = false;
}

function queueReply() {
  const sideToMove = ply % 2 === 0 ? 'w' : 'b';
  if (ply < moves.length && sideToMove !== side) {
    replyTimer = setTimeout(() => {
      replyTimer = undefined;
      advance();
      render();
    }, 430);
  }
}

function viewPosition(targetPly) {
  if (targetPly < 0 || targetPly > ply || targetPly === viewedPly) return;
  clearTimeout(replyTimer);
  replyTimer = undefined;
  viewedPly = targetPly;
  selected = null;
  error = false;
  if (viewedPly === ply) queueReply();
  render();
}

function chooseSquare(name) {
  if (viewedPly < ply || ply === moves.length || replyTimer !== undefined) return;
  const [from, to] = moves[ply];
  error = false;
  if (positions[ply][name]?.[0] === side) {
    selected = selected === name ? null : name;
  } else if (selected) {
    if (selected === from && name === to) {
      advance();
      queueReply();
    } else {
      selected = null;
      error = ply >= 2;
    }
  }
  render();
}

function reset() {
  clearTimeout(replyTimer);
  replyTimer = undefined;
  positions = [startingPosition()];
  ply = 0;
  viewedPly = 0;
  $('history').replaceChildren();
  selected = null;
  error = false;
  queueReply();
  render();
}

function changeOpening() {
  opening = openings[Number($('opening').value)];
  $('line').replaceChildren(...opening.lines.map((item, index) => new Option(item.name, index)));
  $('line').value = '0';
  $('practice-side').value = opening.defaultSide;
  side = opening.defaultSide;
  buildBoard();
  changeLine();
}

function changeLine() {
  line = opening.lines[Number($('line').value)];
  moves = [...opening.start, ...line.moves];
  $('description').textContent = line.description[side];
  reset();
}

function changeSide() {
  side = $('practice-side').value;
  $('description').textContent = line.description[side];
  buildBoard();
  reset();
}

$('board').addEventListener('focusin', event => {
  if (!event.target.matches('.square')) return;
  for (const {button} of squares) button.tabIndex = button === event.target ? 0 : -1;
});

$('board').addEventListener('keydown', event => {
  const offsets = {ArrowUp: -8, ArrowDown: 8, ArrowLeft: -1, ArrowRight: 1};
  if (!event.target.matches('.square') || !(event.key in offsets)) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (!event.shiftKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) return;
  event.preventDefault();
  const index = squares.findIndex(({button}) => button === event.target);
  if ((event.key === 'ArrowLeft' && index % 8 === 0) ||
      (event.key === 'ArrowRight' && index % 8 === 7)) return;
  squares[index + offsets[event.key]]?.button.focus();
});

document.addEventListener('keydown', event => {
  if ($('practice-view').hidden || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest('select, input, textarea, [contenteditable]')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  viewPosition(viewedPly + (event.key === 'ArrowLeft' ? -1 : 1));
});

for (const [index, item] of openings.entries()) {
  $('opening').add(new Option(item.name, index));
}
$('opening').addEventListener('change', changeOpening);
$('line').addEventListener('change', changeLine);
$('practice-side').addEventListener('change', changeSide);
$('restart').addEventListener('click', reset);
$('previous-move').addEventListener('click', () => viewPosition(viewedPly - 1));
$('next-move').addEventListener('click', () => viewPosition(viewedPly + 1));
$('hint').addEventListener('click', () => {
  hintsEnabled = !hintsEnabled;
  render();
});

for (const id of ['learn', 'recall']) {
  $(id).addEventListener('click', () => {
    if (mode === id) return;
    mode = id;
    for (const name of ['learn', 'recall']) $(name).setAttribute('aria-pressed', String(name === mode));
    reset();
  });
}

for (const view of ['practice', 'quiz']) {
  $('show-' + view).addEventListener('click', () => {
    for (const name of ['practice', 'quiz']) {
      $(name + '-view').hidden = name !== view;
      $('show-' + name).setAttribute('aria-pressed', String(name === view));
    }
  });
}

const quizChess = {openings, files, roles, glyphs, playMove, startingPosition};

changeOpening();
