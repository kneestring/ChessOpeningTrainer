(() => {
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
  };

  const categories = {
    notation: 'Next move',
    idea: 'Opening ideas',
    fact: 'True or false',
    position: 'Board position',
    branch: 'Opening tree',
  };
  let round = [];
  let questionIndex = 0;
  let responses = [];
  const openingToggles = new Map();

  function shuffled(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swap]] = [copy[swap], copy[index]];
    }
    return copy;
  }

  function notation(moves, firstPly = 0) {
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

  function questionsFor(quizOpening) {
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

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function renderPosition(position) {
    const board = element('div', 'board quiz-board');
    board.setAttribute('role', 'group');
    board.setAttribute('aria-label', 'Chess position, viewed from White’s side');
    for (const [row, rank] of [...'87654321'].entries()) {
      for (const [column, file] of [...files].entries()) {
        const square = file + rank;
        const piece = position[square];
        const tile = element('div', 'square');
        tile.classList.toggle('dark', (row + column) % 2 === 1);
        if (piece) {
          const glyph = element('span', piece[0] === 'w' ? 'piece white' : 'piece', glyphs[piece[1]]);
          glyph.setAttribute('aria-hidden', 'true');
          tile.append(glyph, element('span', 'sr-only', `${square}, ${piece[0] === 'w' ? 'White' : 'Black'} ${roles[piece[1]]}`));
        }
        if (column === 0) {
          const label = element('span', 'rank', rank);
          label.setAttribute('aria-hidden', 'true');
          tile.append(label);
        }
        if (row === 7) {
          const label = element('span', 'file', file);
          label.setAttribute('aria-hidden', 'true');
          tile.append(label);
        }
        board.append(tile);
      }
    }
    return board;
  }

  function choice(answer, prefix) {
    const button = element('button', 'quiz-choice');
    button.type = 'button';
    button.dataset.answer = answer;
    if (prefix) button.append(element('span', 'tree-move', prefix));
    button.append(element('span', '', answer));
    button.addEventListener('click', () => grade(answer));
    return button;
  }

  function renderBranches(lines, index, firstPly) {
    const groups = new Map();
    for (const line of lines) {
      const move = line.moves[index];
      const key = move?.[2];
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(line);
    }

    const branches = element('ul', 'quiz-branches');
    for (const group of groups.values()) {
      const item = element('li');
      const move = group[0].moves[index];
      const edge = move ? notation([move], firstPly + index) : '';
      if (group.length === 1 || !move) {
        for (const line of group) item.append(choice(line.name, edge));
      } else {
        item.append(element('span', 'tree-fork tree-move', edge), renderBranches(group, index + 1, firstPly));
      }
      branches.append(item);
    }
    return branches;
  }

  function renderTree(quizOpening) {
    const tree = element('div', 'quiz-tree');
    const root = element('div', 'tree-root');
    root.append(element('strong', '', quizOpening.name), element('span', 'tree-move', notation(quizOpening.start)));
    tree.append(root, renderBranches(quizOpening.lines, 0, quizOpening.start.length));
    return tree;
  }

  function renderQuestion() {
    const question = round[questionIndex];
    $('quiz-category').textContent = `${question.openingName} · ${categories[question.type]}`;
    $('quiz-progress').textContent = `Question ${questionIndex + 1} of ${round.length}`;
    $('quiz-question').textContent = question.prompt;
    $('quiz-sequence').textContent = question.sequence ?? '';
    $('quiz-sequence').hidden = !question.sequence;

    const diagram = $('quiz-diagram');
    diagram.replaceChildren();
    diagram.hidden = !question.position;
    if (question.position) diagram.append(renderPosition(question.position));

    const choices = $('quiz-choices');
    choices.replaceChildren();
    choices.hidden = question.type === 'notation';
    if (question.tree) choices.append(renderTree(question.tree));
    if (question.choices) {
      const list = element('div', 'quiz-choice-list');
      list.append(...question.choices.map(answer => choice(answer)));
      choices.append(list);
    }

    $('quiz-notation-form').hidden = question.type !== 'notation';
    $('quiz-move').value = '';
    $('quiz-move').disabled = false;
    $('quiz-check').disabled = false;
    $('quiz-feedback').hidden = true;
    $('quiz-advance').hidden = true;
    $('quiz-question').focus();
  }

  function normalizeMove(value) {
    return value.trim()
      .replace(/^\d+\.{1,3}\s*/, '')
      .replace(/[+#?!]+$/, '')
      .replace(/[0–—]/g, character => character === '0' ? 'O' : '-')
      .toLowerCase();
  }

  function grade(answer) {
    if (responses.length > questionIndex) return;
    const question = round[questionIndex];
    const isNotation = question.type === 'notation';
    if (isNotation && !answer.trim()) {
      $('quiz-move').focus();
      return;
    }
    const correct = isNotation ? normalizeMove(answer) === normalizeMove(question.answer) : answer === question.answer;
    responses.push({openingId: question.openingId, correct});

    for (const button of $('quiz-choices').querySelectorAll('button')) {
      button.disabled = true;
      button.classList.toggle('answer-correct', button.dataset.answer === question.answer);
      button.classList.toggle('answer-incorrect', !correct && button.dataset.answer === answer);
      if (button.dataset.answer === question.answer) button.append(element('span', 'answer-mark', '✓'));
      if (!correct && button.dataset.answer === answer) button.append(element('span', 'answer-mark', '×'));
    }
    $('quiz-move').disabled = true;
    $('quiz-check').disabled = true;
    $('quiz-feedback').hidden = false;
    $('quiz-feedback').classList.toggle('answer-incorrect', !correct);
    $('quiz-feedback-title').textContent = correct ? 'Correct!' : `Answer: ${question.answer}`;
    $('quiz-explanation').textContent = question.explanation;
    $('quiz-next').textContent = questionIndex === round.length - 1 ? 'See results' : 'Next question';
    $('quiz-advance').hidden = false;
    $('quiz-feedback-title').focus();
  }

  function selectedOpenings() {
    return openings.filter(item => openingToggles.get(item.id)?.checked);
  }

  function updateCount() {
    const count = selectedOpenings().reduce((total, item) => {
      const bank = questionBanks[item.id];
      return total + bank.notation.length + bank.ideas.length + 3;
    }, 0);
    const length = $('quiz-length');
    length.max = String(Math.max(1, count));
    length.disabled = count === 0;
    if (count && Number(length.value) > count) length.value = String(count);
    $('quiz-count').textContent = count ? `${count} available` : 'Select at least one opening.';
    $('start-quiz').disabled = count === 0;
  }

  function pickQuestions(selected, length) {
    const pools = shuffled(selected).map(questionsFor).map(shuffled);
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

  function showQuizStage(stage) {
    for (const id of ['quiz-setup', 'quiz-round', 'quiz-results']) $(id).hidden = id !== stage;
  }

  function startRound(event) {
    event.preventDefault();
    const selected = selectedOpenings();
    const length = Number($('quiz-length').value);
    if (!selected.length || !Number.isInteger(length) || length < 1 || length > Number($('quiz-length').max)) return;
    round = pickQuestions(selected, length);
    questionIndex = 0;
    responses = [];
    showQuizStage('quiz-round');
    renderQuestion();
  }

  function advanceQuiz() {
    if (responses.length !== questionIndex + 1) return;
    questionIndex += 1;
    if (questionIndex < round.length) {
      renderQuestion();
      return;
    }
    const correct = responses.filter(response => response.correct).length;
    $('quiz-score').textContent = `${correct} of ${round.length} correct`;
    const breakdown = $('quiz-breakdown');
    breakdown.replaceChildren();
    for (const item of openings) {
      const answers = responses.filter(response => response.openingId === item.id);
      if (answers.length === 0) continue;
      const row = element('li');
      row.append(element('span', '', item.name), element('strong', '', `${answers.filter(answer => answer.correct).length} / ${answers.length}`));
      breakdown.append(row);
    }
    showQuizStage('quiz-results');
    $('quiz-score').focus();
  }

  function switchView(view) {
    for (const name of ['practice', 'quiz']) {
      $(name + '-view').hidden = name !== view;
      $('show-' + name).setAttribute('aria-pressed', String(name === view));
    }
  }

  function chooseOpenings() {
    showQuizStage('quiz-setup');
    openingToggles.values().next().value?.focus();
  }

  for (const item of openings) {
    if (!questionBanks[item.id]) continue;
    const toggle = element('input');
    toggle.type = 'checkbox';
    toggle.checked = true;
    toggle.addEventListener('change', updateCount);
    openingToggles.set(item.id, toggle);
    const label = element('label', 'quiz-opening');
    label.append(toggle, element('span', '', item.name));
    $('quiz-openings').append(label);
  }
  updateCount();

  for (const view of ['practice', 'quiz']) $('show-' + view).addEventListener('click', () => switchView(view));
  $('quiz-start').addEventListener('submit', startRound);
  $('quiz-notation-form').addEventListener('submit', event => {
    event.preventDefault();
    grade($('quiz-move').value);
  });
  $('quiz-next').addEventListener('click', advanceQuiz);
  $('quiz-change-openings').addEventListener('click', chooseOpenings);
  $('quiz-again').addEventListener('click', chooseOpenings);
})();
