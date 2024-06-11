# QuizApp

A trivia quiz web app built with React and Semantic UI. Questions are fetched
live from the [Open Trivia DB](https://opentdb.com). Configure a quiz by
category, difficulty, number of questions, and time limit, then play against
the clock and review your results.

## Features

- Customizable quizzes (category, difficulty, type, question count, timer)
- Countdown timer with time-up handling
- Results screen with score, grade, and per-question review
- **Quiz history & stats** saved locally (best score, average, past attempts)
- **Dark mode** toggle (remembers your choice)
- **In-quiz progress bar** and **keyboard navigation** (1-4 / A-D, Enter)
- Installable PWA with offline detection

## Getting started

```bash
npm install
npm start      # run the dev server at http://localhost:3000
npm test       # run the test suite
npm run build  # production build
```

## Tech stack

React 18 · Semantic UI React · SweetAlert2 · Storybook · Create React App

## Roadmap

See [`docs/implementation_plan.md`](docs/implementation_plan.md) for planned
features and the project roadmap.
