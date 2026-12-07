const questionBanks = {
  italian: {
    notation: [['giuoco-piano', 8], ['pianissimo', 8], ['two-knights', 7]],
    ideas: [
      ['Why does White play c3 in the Giuoco Piano line practiced here?',
        'To prepare a supported d4 push', ['To defend the pawn on e4', 'To open the g-file'],
        'From c3, the pawn supports d4 so White can challenge Black’s center.'],
      ['What is the trade-off when White plays d3 in the Giuoco Pianissimo?',
        'White supports e4 but delays the fight for d4',
        ['White wins a pawn but exposes the king', 'White attacks d5 but loses control of e4'],
        'The pawn on d3 supports e4 and keeps White’s central structure intact. An immediate d4 would challenge the center sooner.'],
      ['In the Two Knights line with 4.Ng5, what makes f7 a target?',
        'The bishop and knight both attack f7', ['The queen pins the f7 pawn', 'White’s rook controls the f-file'],
        'The bishop on c4 and knight on g5 converge on f7, which Black’s king is defending.'],
    ],
    fact: ['True or false: In the Italian Game move order taught here, White moves the knight before the bishop.',
      'True', 'White plays 2.Nf3 before 3.Bc4.'],
    position: ['two-knights', 10, 'Which black piece attacks the bishop on c4?',
      'The knight on a5', ['The knight on f6', 'The bishop on f8'],
      'After 5...Na5, the knight on a5 attacks c4. The knight on f6 does not reach that square.'],
  },
  'queens-gambit': {
    notation: [['declined', 6], ['accepted', 8], ['slav', 9]],
    ideas: [
      ['What is a drawback of 2...e6 in the Queen’s Gambit Declined?',
        'It limits the c8 bishop’s diagonal', ['It leaves d5 undefended', 'It blocks the g8 knight from reaching f6'],
        'The pawn on e6 reinforces d5, but sits on the c8 bishop’s diagonal through d7 and e6.'],
      ['Why does White play e3 in the Queen’s Gambit Accepted line practiced here?',
        'To let the f1 bishop recapture on c4', ['To prepare queenside castling', 'To defend the pawn on c4'],
        'Moving the e-pawn clears e2. The bishop can then travel from f1 through e2 and d3 to c4.'],
      ['Why might Black choose 2...c6 in the Slav Defense?',
        'It supports d5 and leaves the c8 bishop’s diagonal free of the e-pawn',
        ['It traps White’s bishop on c1', 'It allows Black to castle immediately'],
        'The c6 pawn defends d5 while the e-pawn remains on e7, leaving Black the option of developing the bishop outside the pawn chain.'],
    ],
    fact: ['True or false: In the Queen’s Gambit Declined line taught here, Black captures on c4 on move two.',
      'False', 'Black plays 2...e6 in the Declined. The Accepted begins with 2...dxc4.'],
    position: ['accepted', 4, 'Which square did Black’s d-pawn just move to?',
      'c4', ['c6', 'd4'], 'Black’s d5 pawn captured White’s c4 pawn with 2...dxc4.'],
  },
  'caro-kann': {
    notation: [['advance', 5], ['exchange', 5], ['classical', 6]],
    ideas: [
      ['What does White gain by playing 3.e5 in the Caro-Kann Advance?',
        'More space and control of f6', ['An immediate extra pawn', 'An open e-file'],
        'The e5 pawn gains space and attacks f6, a natural development square for Black’s kingside knight.'],
      ['In the Caro-Kann Exchange, what does Black achieve with 3...cxd5?',
        'Black restores a pawn to the center', ['Black opens the d-file completely', 'Black attacks the king with check'],
        'The c6 pawn recaptures on d5. Each side now has a d-file pawn facing the other.'],
      ['Why does Black play 4...Bf5 in the Caro-Kann Classical line?',
        'To develop the bishop outside the pawn chain and attack the e4 knight',
        ['To win the d4 pawn immediately', 'To prevent White from moving the h-pawn'],
        'The bishop steps out before ...e6 can block its diagonal and attacks the knight on e4 from f5.'],
    ],
    fact: ['True or false: White still has a pawn on e4 after 3.exd5 cxd5 in the Caro-Kann Exchange.',
      'False', 'The pawn that started on e4 captured on d5 and was then taken by Black’s c-pawn.'],
    position: ['advance', 6, 'Where is Black’s light-squared bishop in this position?',
      'f5', ['c8', 'g6'], 'Black has developed the c8 bishop to f5, outside the pawn chain.'],
  },
  sicilian: {
    notation: [['najdorf', 9], ['dragon', 9], ['alapin', 3]],
    ideas: [
      ['Why does Black play 5...a6 in the Najdorf?',
        'To control b5 and prepare ...b5', ['To protect the d6 pawn', 'To open a diagonal for the bishop on f8'],
        'The a6 pawn takes b5 away from White’s pieces and supports a later ...b5 pawn push.'],
      ['What is Black preparing with 5...g6 in the Dragon?',
        'To develop the bishop on g7', ['To place a knight on g5', 'To move the queen to h4'],
        'Moving the g-pawn clears g7 for the f8 bishop, which can then influence the center along the long diagonal.'],
      ['What is the trade-off of 2.c3 in the Alapin?',
        'It supports d4 but takes c3 away from the b1 knight',
        ['It protects e4 but blocks the bishop on f1', 'It attacks c5 but gives up control of d4'],
        'From c3 the pawn can support a d4 push. The b1 knight must wait or develop to another square.'],
    ],
    fact: ['True or false: The Najdorf and Dragon lines taught here follow the same move order through 5.Nc3.',
      'True', 'After 5.Nc3, Black plays 5...a6 in the Najdorf and 5...g6 in the Dragon.'],
    position: ['dragon', 12, 'Where did Black fianchetto the dark-squared bishop?',
      'g7', ['g6', 'f8'], 'Black played ...g6 to clear g7 and then moved the bishop there with 6...Bg7.'],
  },
  vienna: {
    notation: [['vienna-gambit', 5], ['stanley', 6], ['max-lange', 3]],
    ideas: [
      ['Why does Black answer 3.f4 with 3...d5 in this Vienna Gambit line?',
        'To counterattack White’s e4 pawn in the center', ['To pin the c3 knight', 'To defend the f6 knight with a pawn'],
        'The d-pawn attacks e4. After White captures on e5, the f6 knight can take on e4.'],
      ['Why is f7 vulnerable after White plays Qh5 in this Stanley line?',
        'The queen and bishop both attack f7', ['The c3 knight pins the f7 pawn', 'Black’s king has already castled queenside'],
        'The queen attacks f7 from h5 and the bishop supports the attack from c4. Black’s ...Nd6 adds a defender.'],
      ['What does Black’s 2...Nc6 accomplish in the Max Lange Defense?',
        'It develops a knight and defends e5', ['It attacks White’s e4 pawn directly', 'It clears the way for kingside castling'],
        'The knight moves from b8 to c6, where it protects Black’s e5 pawn.'],
    ],
    fact: ['True or false: In the Vienna Game move order taught here, White plays 2.Nf3.',
      'False', 'White plays 2.Nc3, developing the queenside knight and keeping the f-pawn free to move.'],
    position: ['stanley', 8, 'Which black piece is defending f7 besides the king?',
      'The knight on d6', ['The knight on b8', 'The bishop on f8'],
      'After 4...Nd6, the knight can jump from d6 to f7 if White captures there.'],
  },
  'kings-indian': {
    notation: [['kid-classical', 8], ['samisch', 10], ['four-pawns', 11]],
    ideas: [
      ['What is Black’s goal with 6...e5 in this King’s Indian Classical line?',
        'To challenge White’s d4 pawn', ['To block the bishop on g7 permanently', 'To attack the knight on c3 directly'],
        'Black lets White build a broad center, then uses ...e5 to put pressure on it.'],
      ['What is the trade-off of 5.f3 in the Sämisch?',
        'It supports e4 but takes f3 away from the g1 knight',
        ['It opens the f-file but weakens the d4 pawn', 'It wins a pawn but blocks the c1 bishop'],
        'The f3 pawn reinforces e4. The g1 knight has to find another square, often e2 after the bishop develops.'],
      ['Why does Black play 6...c5 in this Four Pawns Attack line?',
        'To attack the d4 pawn before White advances further',
        ['To protect the f6 knight', 'To stop White from castling kingside'],
        'Black challenges the broad pawn center with ...c5. After White advances to d5, ...e6 attacks it again.'],
    ],
    fact: ['True or false: In all three King’s Indian lines taught here, Black develops the f8 bishop to g7.',
      'True', 'All three lines share 3...Bg7 before branching on White’s fifth move.'],
    position: ['four-pawns', 9, 'Which squares hold White’s four advanced pawns?',
      'c4, d4, e4, and f4', ['c4, d4, e4, and f3', 'c3, d4, e4, and f4'],
      'White’s 5.f4 adds the f-pawn to the three pawns already on c4, d4, and e4.'],
  },
};

export const categories = {
  notation: 'Next move',
  idea: 'Opening ideas',
  fact: 'True or false',
  position: 'Board position',
  branch: 'Opening tree',
};

function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export function notation(moves, firstPly = 0) {
  return moves.map((move, index) => {
    const ply = firstPly + index;
    const number = Math.floor(ply / 2) + 1;
    if (ply % 2 === 0) return number + '.' + move[2];
    return index === 0 ? number + '...' + move[2] : move[2];
  }).join(' ');
}

function branchPrefix(line, lines) {
  const prefix = [];
  let candidates = lines;
  for (const [index, move] of line.moves.entries()) {
    prefix.push(move);
    candidates = candidates.filter(item => item.moves[index]?.[2] === move[2]);
    if (candidates.length === 1 && prefix.length >= 2) break;
  }
  return prefix;
}

function questionsFor(quizOpening, {playMove, startingPosition}) {
  const {name, start, lines} = quizOpening;
  const bank = questionBanks[quizOpening.id];
  const findLine = id => lines.find(item => item.id === id);
  const questions = bank.notation.map(([id, ply]) => {
    const line = findLine(id);
    const lineMoves = [...start, ...line.moves];
    const [,,, explanation] = lineMoves[ply];
    const color = ply % 2 === 0 ? 'White' : 'Black';
    return {
      type: 'notation',
      prompt: `What does ${color} play next in this ${line.name} line?`,
      sequence: notation(lineMoves.slice(0, ply)),
      answer: lineMoves[ply][2],
      explanation,
    };
  });

  for (const [prompt, answer, alternatives, explanation] of bank.ideas) {
    questions.push({type: 'idea', prompt, answer, choices: shuffled([answer, ...alternatives]), explanation});
  }

  const [fact, truth, factExplanation] = bank.fact;
  questions.push({type: 'fact', prompt: fact, answer: truth, choices: ['True', 'False'], explanation: factExplanation});

  const [id, ply, prompt, answer, alternatives, explanation] = bank.position;
  const position = [...start, ...findLine(id).moves].slice(0, ply).reduce(playMove, startingPosition());
  questions.push({type: 'position', prompt, answer, choices: shuffled([answer, ...alternatives]), explanation, position});

  const branch = shuffled(lines)[0];
  const prefix = branchPrefix(branch, lines);
  questions.push({
    type: 'branch',
    prompt: 'Which branch matches this move sequence?',
    sequence: notation([...start, ...prefix]),
    answer: branch.name,
    explanation: `${notation(prefix, start.length)} leads to ${branch.name} in this trainer.`,
    tree: quizOpening,
  });
  return questions.map(question => ({...question, openingId: quizOpening.id, openingName: name}));
}


export function questionCount(opening) {
  const bank = questionBanks[opening.id];
  return bank ? bank.notation.length + bank.ideas.length + 3 : 0;
}

export function pickQuestions(selected, length, chess) {
  const pools = shuffled(selected).map(opening => questionsFor(opening, chess)).map(shuffled);
  const questions = [];
  const includedTypes = new Set();
  while (questions.length < length && pools.some(pool => pool.length)) {
    for (const pool of pools) {
      if (!pool.length) continue;
      const unusedTypeIndex = pool.findIndex(question => !includedTypes.has(question.type));
      const [question] = pool.splice(Math.max(0, unusedTypeIndex), 1);
      includedTypes.add(question.type);
      questions.push(question);
      if (questions.length === length) break;
    }
  }
  return shuffled(questions);
}


export function normalizeMove(value) {
  return value.trim()
    .replace(/^\d+\.{1,3}\s*/, '')
    .replace(/[+#?!]+$/, '')
    .replace(/[0–—]/g, character => character === '0' ? 'O' : '-')
    .toLowerCase();
}
