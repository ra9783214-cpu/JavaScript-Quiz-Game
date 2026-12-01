# JavaScript-Quiz-Game
An interactive JavaScript Quiz Game built using HTML, CSS, and JavaScript. It allows users to answer multiple-choice questions, test their knowledge, and view their scores through a simple and user-friendly interface.


## Features

- Questions and answers stored in an array of objects (`quizQuestions`)
- `runQuiz()` function holds the console quiz logic
- `for` loop to ask each question one by one
- Input cleaned with `toLowerCase()` and `trim()` for fair comparison
- Immediate feedback after every answer (correct / correct answer shown)
- Score tracking and final score display (e.g. `4 / 6`)
- On-page quiz with progress bar, feedback colors, result screen and Play Again button

## Project Structure

```
quiz-game/
├── index.html   # Start, quiz and result screens
├── style.css    # Styling for the page
├── quiz.js      # Quiz logic (console + on-page)
└── README.md    # Project documentation
```

## How to Run

### Option 1: HTML page
1. Keep `index.html`, `style.css` and `quiz.js` in the same folder.
2. Open `index.html` in a browser.
3. Click **Start Quiz**, type your answer and press **Submit Answer** (or Enter).
4. Click **Next Question** until the final score appears.

### Option 2: Browser console
1. Open any browser and press `F12` to open Developer Tools.
2. Go to the **Console** tab.
3. Copy the full code from `quiz.js`, paste it into the console and press Enter.
4. Type `runQuiz()` and press Enter.
5. Answer each prompt and read the feedback.

## Concepts Used

Arrays, objects, `for` loops, functions, `if-else` conditionals, DOM events, `prompt()`, `alert()`, `toLowerCase()`, `trim()`.

## Possible Improvements

- Add more questions
- Multiple-choice options
- Timer for each question
- Hints for wrong answers
- High scores with `localStorage`

## Submission

Push all files to a GitHub repository and share the link with the faculty.
