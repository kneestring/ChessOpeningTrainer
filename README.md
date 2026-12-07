# First Moves

First Moves is a browser-based chess opening trainer. Practice as White or Black, then test your recall of move notation, opening ideas, and board positions.

## Get started

Download or clone this repository and open `index.html` in a browser. The trainer runs offline and needs no installation or build step.

## Practice

Choose an opening and line, then pick a side. Use **Learn** for move guidance or **Recall** to play from memory. Turn on **Show hints** to see an arrow and a tip on each of your turns.

Use **←** and **→** to review one move at a time, or click an entry under **Played moves** to jump to that position. Return to the latest move to resume practice. With keyboard focus on the board, use Up and Down Arrow or hold Shift with Left or Right Arrow to move between squares.

| Opening | Practice lines |
| --- | --- |
| Italian Game | Giuoco Piano, Giuoco Pianissimo, Two Knights Defense |
| Queen’s Gambit | Declined, Accepted, Slav Defense |
| Caro-Kann Defense | Advance, Exchange, Classical |

## Quiz

Select the openings to include and set the number of questions. A round defaults to five questions and can use up to the number available for the selected openings.

Questions cover the next move in algebraic notation, opening plans, true-or-false facts, board positions, and matching a move sequence to a branch of the opening tree. Each answer includes an explanation. The results show your score by opening.

## Project files

- `index.html` contains the Practice and Quiz views.
- `trainer.js` contains the opening lines, board logic, and practice controls.
- `quiz.js` contains the question bank, quiz controls, and opening tree.
- `style.css` contains the shared styles.
