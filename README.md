# First Moves

First Moves is a browser-based chess opening trainer. Practice as White or Black, then test your recall of move notation, opening ideas, and board positions.

## Get started

Download or clone this repository and open `index.html` in a browser. The trainer runs offline with the included quiz bundle.

## Practice

Choose an opening and line, then pick a side. Use **Learn** for move guidance or **Recall** to play from memory. Turn on **Show hints** to see an arrow and a tip on each of your turns.

Use **←** and **→** to review one move at a time, or click an entry under **Played moves** to jump to that position. Return to the latest move to resume practice. With keyboard focus on the board, use Up and Down Arrow or hold Shift with Left or Right Arrow to move between squares.

| Opening | Practice lines |
| --- | --- |
| Italian Game | Giuoco Piano, Giuoco Pianissimo, Two Knights Defense |
| Queen’s Gambit | Declined, Accepted, Slav Defense |
| Caro-Kann Defense | Advance, Exchange, Classical |
| Sicilian Defense | Najdorf, Dragon, Alapin |
| Vienna Game | Vienna Gambit, Stanley, Max Lange Defense |
| King’s Indian Defense | Classical, Sämisch, Four Pawns Attack |

## Quiz

Select the openings to include and set the number of questions. A round defaults to five questions and can use up to the number available for the selected openings.

Questions cover the next move in algebraic notation, opening plans, true-or-false facts, board positions, and matching a move sequence to a branch of the opening tree. Each answer includes an explanation. The results show your score by opening.

## Build the quiz

The Quiz view uses React. After editing the files in `quiz/`, run these commands from the project directory to regenerate `quiz.bundle.js`.

```sh
npm ci
npm run build
```

## Project files

- `index.html` contains the Practice and Quiz views.
- `trainer.js` contains the opening lines, board logic, and practice controls.
- `quiz/Quiz.jsx` contains the quiz interface and its React state.
- `quiz/questions.js` contains the question bank, round selection, and notation helpers.
- `quiz.bundle.js` is the generated script for running the quiz offline.
- `style.css` contains the shared styles.
- `fonts/` contains the font files and their licenses for offline use.
