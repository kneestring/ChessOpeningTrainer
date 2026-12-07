import {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {categories, normalizeMove, notation, pickQuestions, questionCount} from './questions.js';

function QuizSetup({openings, selected, length, available, onToggle, onLength, onStart, returnFocus}) {
  const firstOpening = useRef(null);
  useEffect(() => {
    if (returnFocus) firstOpening.current?.focus();
  }, [returnFocus]);

  return (
    <div className="quiz-stage" id="quiz-setup">
      <form id="quiz-start" onSubmit={onStart}>
        <fieldset>
          <legend>Openings</legend>
          <div id="quiz-openings" className="quiz-openings">
            {openings.map((opening, index) => (
              <label className="quiz-opening" key={opening.id}>
                <input
                  type="checkbox"
                  ref={index === 0 ? firstOpening : undefined}
                  checked={selected.includes(opening.id)}
                  onChange={() => onToggle(opening.id)}
                />
                <span>{opening.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="quiz-length">
          <label className="field-label" htmlFor="quiz-length">Number of questions</label>
          <div className="quiz-length-control">
            <input
              type="number"
              id="quiz-length"
              min="1"
              max={Math.max(1, available)}
              step="1"
              value={length}
              required
              disabled={!available}
              aria-describedby="quiz-count"
              onChange={event => onLength(event.target.value)}
            />
            <span id="quiz-count" className="quiz-progress" aria-live="polite">
              {available ? `${available} available` : 'Select at least one opening.'}
            </span>
          </div>
        </div>
        <div className="quiz-actions">
          <button className="primary-button" id="start-quiz" type="submit" disabled={!available}>Start quiz</button>
        </div>
      </form>
    </div>
  );
}

function PositionDiagram({position, files, roles, glyphs}) {
  return (
    <div className="board quiz-board" role="group" aria-label="Chess position, viewed from White’s side">
      {[...'87654321'].flatMap((rank, row) => [...files].map((file, column) => {
        const square = file + rank;
        const piece = position[square];
        const color = piece?.[0] === 'w' ? 'White' : 'Black';
        return (
          <div className={(row + column) % 2 ? 'square dark' : 'square'} key={square}>
            {piece && (
              <>
                <span className={color === 'White' ? 'piece white' : 'piece'} aria-hidden="true">{glyphs[piece[1]]}</span>
                <span className="sr-only">{square}, {color} {roles[piece[1]]}</span>
              </>
            )}
            {column === 0 && <span className="rank" aria-hidden="true">{rank}</span>}
            {row === 7 && <span className="file" aria-hidden="true">{file}</span>}
          </div>
        );
      }))}
    </div>
  );
}

function AnswerChoice({label, prefix, answer, response, onAnswer}) {
  const isCorrect = response && label === answer;
  const isIncorrect = response && !response.correct && response.value === label;
  const resultClass = isCorrect ? ' answer-correct' : isIncorrect ? ' answer-incorrect' : '';
  return (
    <button
      className={'quiz-choice' + resultClass}
      type="button"
      disabled={Boolean(response)}
      onClick={() => onAnswer(label)}
    >
      {prefix && <span className="tree-move">{prefix}</span>}
      <span>{label}</span>
      {isCorrect && <span className="answer-mark" aria-label="Correct answer">✓</span>}
      {isIncorrect && <span className="answer-mark" aria-label="Incorrect answer">×</span>}
    </button>
  );
}

function OpeningBranches({lines, index, firstPly, choice}) {
  const groups = new Map();
  for (const line of lines) {
    const move = line.moves[index]?.[2];
    if (!groups.has(move)) groups.set(move, []);
    groups.get(move).push(line);
  }
  return (
    <ul className="quiz-branches">
      {[...groups].map(([move, group]) => {
        const shared = [];
        let nextIndex = index;
        if (move) {
          const firstLine = group[0].moves;
          shared.push(firstLine[nextIndex++]);
          if (group.length > 1) {
            while (firstLine[nextIndex] && group.every(line => line.moves[nextIndex]?.[2] === firstLine[nextIndex][2])) {
              shared.push(firstLine[nextIndex++]);
            }
          }
        }
        const edge = notation(shared, firstPly + index);
        return (
          <li key={move ?? 'end'}>
            {group.length === 1 || !move
              ? group.map(line => <AnswerChoice key={line.id} {...choice} label={line.name} prefix={edge} />)
              : <>
                  <span className="tree-fork tree-move">{edge}</span>
                  <OpeningBranches lines={group} index={nextIndex} firstPly={firstPly} choice={choice} />
                </>}
          </li>
        );
      })}
    </ul>
  );
}

function OpeningTree({opening, choice}) {
  return (
    <div className="quiz-tree">
      <div className="tree-root">
        <strong>{opening.name}</strong>
        <span className="tree-move">{notation(opening.start)}</span>
      </div>
      <OpeningBranches lines={opening.lines} index={0} firstPly={opening.start.length} choice={choice} />
    </div>
  );
}

function NotationAnswer({onAnswer, disabled}) {
  const [move, setMove] = useState('');
  const field = useRef(null);

  function submit(event) {
    event.preventDefault();
    if (move.trim()) onAnswer(move);
    else field.current.focus();
  }

  return (
    <form id="quiz-notation-form" onSubmit={submit}>
      <label htmlFor="quiz-move">Your move in algebraic notation</label>
      <div className="quiz-actions">
        <input
          id="quiz-move"
          ref={field}
          type="text"
          required
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={12}
          value={move}
          onChange={event => setMove(event.target.value)}
          disabled={disabled}
        />
        <button className="primary-button" id="quiz-check" type="submit" disabled={disabled}>Check move</button>
      </div>
    </form>
  );
}

function Feedback({question, response, isLast, onNext}) {
  const heading = useRef(null);
  useEffect(() => {
    heading.current.focus();
  }, []);
  return (
    <>
      <div className={response.correct ? 'quiz-feedback' : 'quiz-feedback answer-incorrect'} id="quiz-feedback">
        <h3 id="quiz-feedback-title" ref={heading} tabIndex={-1}>
          {response.correct ? 'Correct!' : `Answer: ${question.answer}`}
        </h3>
        <p id="quiz-explanation">{question.explanation}</p>
      </div>
      <div className="quiz-actions" id="quiz-advance">
        <button className="primary-button" id="quiz-next" type="button" onClick={onNext}>
          {isLast ? 'See results' : 'Next question'}
        </button>
      </div>
    </>
  );
}

function QuizQuestion({question, index, total, response, chess, onAnswer, onNext, onSettings}) {
  const heading = useRef(null);
  useEffect(() => {
    heading.current.focus();
  }, []);

  const choice = {answer: question.answer, response, onAnswer};
  return (
    <div className="quiz-stage" id="quiz-round">
      <div className="quiz-meta">
        <span id="quiz-category">{question.openingName} · {categories[question.type]}</span>
        <button className="quiz-setup-link" id="quiz-change-openings" type="button" onClick={onSettings}>Quiz settings</button>
      </div>
      <h2 id="quiz-question" ref={heading} tabIndex={-1}>{question.prompt}</h2>
      <p id="quiz-progress" className="quiz-progress">Question {index + 1} of {total}</p>
      {question.sequence && <p className="quiz-notation" id="quiz-sequence">{question.sequence}</p>}
      {question.type === 'notation'
        ? <NotationAnswer onAnswer={onAnswer} disabled={Boolean(response)} />
        : (
          <div className="quiz-question-body">
            {question.position && (
              <div id="quiz-diagram">
                <PositionDiagram position={question.position} files={chess.files} roles={chess.roles} glyphs={chess.glyphs} />
              </div>
            )}
            <div id="quiz-choices" role="group" aria-labelledby="quiz-question">
              {question.tree
                ? <OpeningTree opening={question.tree} choice={choice} />
                : (
                  <div className="quiz-choice-list">
                    {question.choices.map(label => <AnswerChoice key={label} {...choice} label={label} />)}
                  </div>
                )}
            </div>
          </div>
        )}
      {response && <Feedback question={question} response={response} isLast={index + 1 === total} onNext={onNext} />}
    </div>
  );
}

function QuizResults({openings, responses, onAgain}) {
  const heading = useRef(null);
  useEffect(() => {
    heading.current.focus();
  }, []);
  const correct = responses.filter(response => response.correct).length;

  return (
    <div className="quiz-stage" id="quiz-results">
      <h2 id="quiz-score" ref={heading} tabIndex={-1}>{correct} of {responses.length} correct</h2>
      <ul id="quiz-breakdown" className="quiz-breakdown">
        {openings.map(opening => {
          const answers = responses.filter(response => response.openingId === opening.id);
          if (!answers.length) return null;
          return (
            <li key={opening.id}>
              <span>{opening.name}</span>
              <strong>{answers.filter(answer => answer.correct).length} / {answers.length}</strong>
            </li>
          );
        })}
      </ul>
      <div className="quiz-actions">
        <button className="primary-button" id="quiz-again" type="button" onClick={onAgain}>New quiz</button>
      </div>
    </div>
  );
}

function Quiz({chess}) {
  const openings = chess.openings.filter(opening => questionCount(opening) > 0);
  const countSelected = ids => openings.reduce((total, opening) => (
    total + (ids.includes(opening.id) ? questionCount(opening) : 0)
  ), 0);

  const [settings, setSettings] = useState(() => ({
    selected: openings.map(opening => opening.id),
    length: String(Math.min(5, countSelected(openings.map(opening => opening.id)) || 1)),
  }));
  const [stage, setStage] = useState('setup');
  const [session, setSession] = useState(null);
  const available = countSelected(settings.selected);

  function toggleOpening(id) {
    setSettings(current => {
      const selected = current.selected.includes(id)
        ? current.selected.filter(item => item !== id)
        : [...current.selected, id];
      const count = countSelected(selected);
      return {selected, length: count && Number(current.length) > count ? String(count) : current.length};
    });
  }

  function start(event) {
    event.preventDefault();
    const length = Number(settings.length);
    if (!Number.isInteger(length) || length < 1 || length > available) return;
    const selected = openings.filter(opening => settings.selected.includes(opening.id));
    setSession({questions: pickQuestions(selected, length, chess), index: 0, responses: []});
    setStage('round');
  }

  function answer(value) {
    setSession(current => {
      if (current.index !== session.index || current.responses.length > current.index) return current;
      const question = current.questions[current.index];
      const correct = question.type === 'notation'
        ? normalizeMove(value) === normalizeMove(question.answer)
        : value === question.answer;
      const response = {openingId: question.openingId, value, correct};
      return {...current, responses: [...current.responses, response]};
    });
  }

  function next() {
    if (session.responses.length !== session.index + 1) return;
    if (session.index + 1 === session.questions.length) setStage('results');
    else setSession({...session, index: session.index + 1});
  }

  function showSettings() {
    setStage('setup');
  }

  return (
    <>
      <h1 id="quiz-title">Quiz</h1>
      {stage === 'setup' && (
        <QuizSetup
          openings={openings}
          selected={settings.selected}
          length={settings.length}
          available={available}
          onToggle={toggleOpening}
          onLength={length => setSettings(current => ({...current, length}))}
          onStart={start}
          returnFocus={Boolean(session)}
        />
      )}
      {stage === 'round' && (
        <QuizQuestion
          key={session.index}
          question={session.questions[session.index]}
          index={session.index}
          total={session.questions.length}
          response={session.responses[session.index]}
          chess={chess}
          onAnswer={answer}
          onNext={next}
          onSettings={showSettings}
        />
      )}
      {stage === 'results' && <QuizResults openings={openings} responses={session.responses} onAgain={showSettings} />}
    </>
  );
}

createRoot(document.getElementById('quiz-view')).render(<Quiz chess={quizChess} />);
