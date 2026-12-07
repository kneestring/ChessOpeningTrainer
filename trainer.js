const openSicilianMoves = [
  ['g1', 'f3', 'Nf3', 'Develop the knight and prepare to play d4.'],
  ['d7', 'd6', 'd6', 'Control e5 and open a diagonal for the light-squared bishop.'],
  ['d2', 'd4', 'd4', 'Challenge the c5 pawn and open the center.'],
  ['c5', 'd4', 'cxd4', 'Trade your c-pawn for White’s central d-pawn.'],
  ['f3', 'd4', 'Nxd4', 'Recapture with the knight and bring it into the center.'],
  ['g8', 'f6', 'Nf6', 'Develop the knight with an attack on e4.'],
  ['b1', 'c3', 'Nc3', 'Develop your second knight and defend e4.'],
];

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
  {
    id: 'sicilian',
    name: 'Sicilian Defense',
    defaultSide: 'b',
    start: [
      ['e2', 'e4', 'e4', 'Take space and control d5 and f5.'],
      ['c7', 'c5', 'c5', 'Use a flank pawn to control the central d4 square.'],
    ],
    lines: [
      {
        id: 'najdorf',
        name: 'Najdorf Variation',
        description: {
          w: 'Open the center with d4 and develop your kingside bishop to e2.',
          b: 'Control b5 with a6, then use e5 to gain space and drive away the d4 knight.',
        },
        moves: [
          ...openSicilianMoves,
          ['a7', 'a6', 'a6', 'Control b5 and prepare for queenside expansion with ...b5.'],
          ['f1', 'e2', 'Be2', 'Develop the bishop and clear the way for kingside castling.'],
          ['e7', 'e5', 'e5', 'Gain space and attack the knight on d4.'],
        ],
      },
      {
        id: 'dragon',
        name: 'Dragon Variation',
        description: {
          w: 'Develop the bishop to e3 and use f3 to reinforce e4.',
          b: 'Fianchetto the bishop on g7 and castle kingside.',
        },
        moves: [
          ...openSicilianMoves,
          ['g7', 'g6', 'g6', 'Clear g7 for the dark-squared bishop.'],
          ['c1', 'e3', 'Be3', 'Develop the bishop and defend the knight on d4.'],
          ['f8', 'g7', 'Bg7', 'Develop the bishop on the long diagonal.'],
          ['f2', 'f3', 'f3', 'Reinforce e4 and take away g4 from Black’s knight.'],
          ['e8', 'g8', 'O-O', 'Castle kingside to bring your king to safety.', ['h8', 'f8']],
        ],
      },
      {
        id: 'alapin',
        name: 'Alapin Variation',
        description: {
          w: 'Prepare to build a pawn center with c3 and d4.',
          b: 'Challenge e4 with d5, then develop with pressure on White’s center.',
        },
        moves: [
          ['c2', 'c3', 'c3', 'Prepare a supported d4 push.'],
          ['d7', 'd5', 'd5', 'Challenge White’s e4 pawn right away.'],
          ['e4', 'd5', 'exd5', 'Resolve the central pawn tension by capturing on d5.'],
          ['d8', 'd5', 'Qxd5', 'Recapture on d5. White’s pawn on c3 blocks the knight’s usual route there.'],
          ['d2', 'd4', 'd4', 'Use the support of your c3 pawn to challenge c5.'],
          ['g8', 'f6', 'Nf6', 'Develop the knight and control e4.'],
          ['g1', 'f3', 'Nf3', 'Develop your knight and support d4.'],
          ['c8', 'g4', 'Bg4', 'Develop the bishop and pin the knight to the queen.'],
        ],
      },
    ],
  },
  {
    id: 'vienna',
    name: 'Vienna Game',
    defaultSide: 'w',
    start: [
      ['e2', 'e4', 'e4', 'Take space and open a diagonal for your kingside bishop.'],
      ['e7', 'e5', 'e5', 'Match White’s claim on the center.'],
      ['b1', 'c3', 'Nc3', 'Develop the queenside knight while keeping the f-pawn free to advance.'],
    ],
    lines: [
      {
        id: 'vienna-gambit',
        name: 'Vienna Gambit',
        description: {
          w: 'Challenge Black’s e5 pawn with f4, then develop after the center opens.',
          b: 'Meet f4 with d5 and use your kingside knight to capture on e4.',
        },
        moves: [
          ['g8', 'f6', 'Nf6', 'Develop your knight and put pressure on e4.'],
          ['f2', 'f4', 'f4', 'Challenge the pawn on e5 and offer your f-pawn.'],
          ['d7', 'd5', 'd5', 'Counter in the center and attack the e4 pawn.'],
          ['f4', 'e5', 'fxe5', 'Capture on e5 and attack the knight on f6.'],
          ['f6', 'e4', 'Nxe4', 'Move your attacked knight into the center and capture on e4.'],
          ['g1', 'f3', 'Nf3', 'Develop the kingside knight and reinforce e5.'],
          ['e4', 'c3', 'Nxc3', 'Exchange your central knight for White’s queenside knight.'],
          ['d2', 'c3', 'dxc3', 'Recapture and open a diagonal for the bishop on c1.'],
        ],
      },
      {
        id: 'stanley',
        name: 'Stanley Variation',
        description: {
          w: 'Develop the bishop to c4 and use Qh5 to threaten f7 if Black takes on e4.',
          b: 'If you capture on e4, use Nd6 to defend f7 and attack the bishop on c4.',
        },
        moves: [
          ['g8', 'f6', 'Nf6', 'Develop the knight and attack the e4 pawn.'],
          ['f1', 'c4', 'Bc4', 'Develop the bishop and put pressure on f7.'],
          ['f6', 'e4', 'Nxe4', 'Take the e4 pawn. Be ready to defend f7 after White’s queen move.'],
          ['d1', 'h5', 'Qh5', 'Threaten Qxf7 mate with support from the bishop on c4.'],
          ['e4', 'd6', 'Nd6', 'Protect f7 and attack the bishop on c4.'],
          ['c4', 'b3', 'Bb3', 'Retreat the attacked bishop while keeping it aimed at f7.'],
          ['b8', 'c6', 'Nc6', 'Develop your queenside knight and defend e5.'],
        ],
      },
      {
        id: 'max-lange',
        name: 'Max Lange Defense',
        description: {
          w: 'Develop to c4, support e4 with d3, and bring out your kingside knight.',
          b: 'Support e5 with Nc6, then develop your remaining knight and kingside bishop.',
        },
        moves: [
          ['b8', 'c6', 'Nc6', 'Develop the queenside knight and defend e5.'],
          ['f1', 'c4', 'Bc4', 'Develop the bishop and aim at f7.'],
          ['g8', 'f6', 'Nf6', 'Bring out your second knight and attack e4.'],
          ['d2', 'd3', 'd3', 'Reinforce e4 and open a diagonal for the bishop on c1.'],
          ['f8', 'c5', 'Bc5', 'Develop the kingside bishop and put pressure on f2.'],
          ['g1', 'f3', 'Nf3', 'Develop your second knight and clear the way to castle.'],
          ['d7', 'd6', 'd6', 'Reinforce e5 and free the light-squared bishop.'],
        ],
      },
    ],
  },
  {
    id: 'kings-indian',
    name: 'King’s Indian Defense',
    defaultSide: 'b',
    start: [
      ['d2', 'd4', 'd4', 'Claim space with your queen’s pawn.'],
      ['g8', 'f6', 'Nf6', 'Develop the knight and control e4.'],
      ['c2', 'c4', 'c4', 'Gain queenside space and control d5.'],
      ['g7', 'g6', 'g6', 'Prepare to develop the bishop on g7.'],
      ['b1', 'c3', 'Nc3', 'Develop the knight and prepare e4.'],
      ['f8', 'g7', 'Bg7', 'Fianchetto the bishop to put it on the long diagonal.'],
      ['e2', 'e4', 'e4', 'Build a broad pawn center alongside d4 and c4.'],
      ['d7', 'd6', 'd6', 'Control e5 and prepare to challenge White’s center.'],
    ],
    lines: [
      {
        id: 'kid-classical',
        name: 'King’s Indian Classical Variation',
        description: {
          w: 'Develop your kingside pieces, castle, and use d5 to gain space.',
          b: 'Castle before challenging the center with e5, then regroup after d5.',
        },
        moves: [
          ['g1', 'f3', 'Nf3', 'Develop the knight and support d4.'],
          ['e8', 'g8', 'O-O', 'Castle kingside before opening the center.', ['h8', 'f8']],
          ['f1', 'e2', 'Be2', 'Develop the bishop and clear the way to castle.'],
          ['e7', 'e5', 'e5', 'Challenge White’s pawn on d4.'],
          ['e1', 'g1', 'O-O', 'Bring your king to safety on the kingside.', ['h1', 'f1']],
          ['b8', 'c6', 'Nc6', 'Develop the knight and increase pressure on d4.'],
          ['d4', 'd5', 'd5', 'Close the center and attack the knight on c6.'],
          ['c6', 'e7', 'Ne7', 'Retreat the knight and keep it available for kingside play.'],
        ],
      },
      {
        id: 'samisch',
        name: 'Sämisch Variation',
        description: {
          w: 'Use f3 to reinforce e4, then develop the bishop to e3 and queen to d2.',
          b: 'Castle, challenge the center with e5, then use c6 to pressure d5.',
        },
        moves: [
          ['f2', 'f3', 'f3', 'Reinforce e4 and take control of g4.'],
          ['e8', 'g8', 'O-O', 'Castle kingside before challenging the center.', ['h8', 'f8']],
          ['c1', 'e3', 'Be3', 'Develop the bishop and support d4.'],
          ['e7', 'e5', 'e5', 'Challenge White’s d4 pawn.'],
          ['d4', 'd5', 'd5', 'Gain space and close the center.'],
          ['c7', 'c6', 'c6', 'Put pressure on the advanced d5 pawn.'],
          ['d1', 'd2', 'Qd2', 'Support the bishop on e3 and clear d1 for possible queenside castling.'],
        ],
      },
      {
        id: 'four-pawns',
        name: 'Four Pawns Attack',
        description: {
          w: 'Add f4 to your broad pawn center, then develop behind your space advantage.',
          b: 'Castle and attack White’s center with c5 and e6 before it advances further.',
        },
        moves: [
          ['f2', 'f4', 'f4', 'Add a fourth pawn to your center and prepare possible expansion with e5.'],
          ['e8', 'g8', 'O-O', 'Castle kingside so you can challenge the center.', ['h8', 'f8']],
          ['g1', 'f3', 'Nf3', 'Develop the knight and reinforce d4.'],
          ['c7', 'c5', 'c5', 'Challenge White’s center with a direct attack on d4.'],
          ['d4', 'd5', 'd5', 'Gain space and keep your center intact.'],
          ['e7', 'e6', 'e6', 'Challenge the d5 pawn with a second pawn break.'],
          ['f1', 'e2', 'Be2', 'Develop the bishop and prepare to castle kingside.'],
          ['e6', 'd5', 'exd5', 'Trade your e-pawn for White’s advanced d-pawn.'],
          ['c4', 'd5', 'cxd5', 'Recapture and keep a pawn on d5.'],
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
let hintedPly;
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
  const showHint = hintedPly === viewedPly && !reviewing && !waitingForReply;
  renderHintArrow(showHint ? next : undefined);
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
  $('hint').disabled = reviewing || waitingForReply || !next;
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
    detail = showHint ? `Play ${next[2]}. ${next[3]}` : 'That move isn’t in this practice line.';
  } else if (showHint || (mode === 'learn' && !firstTurn)) {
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
  hintedPly = undefined;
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
  hintedPly = undefined;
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
  if ($('hint').disabled) return;
  hintedPly = ply;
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
