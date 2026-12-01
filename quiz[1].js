// JavaScript Quiz Game

// Quiz questions array: each item has a question and an answer
const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which language runs in the browser? (hint: not Python)", answer: "javascript" },
  { question: "What is 12 x 8?", answer: "96" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What does CSS stand for? (3 words)", answer: "cascading style sheets" },
  { question: "Which HTML tag is used to create a hyperlink?", answer: "a" }
];

// Normalize input and compare with the correct answer
function checkAnswer(userInput, correctAnswer) {
  return (userInput || "").toLowerCase().trim() === correctAnswer.toLowerCase().trim();
}

// ---------- Console version (prompt + alert) ----------
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const userInput = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + quizQuestions[i].question
    );

    if (checkAnswer(userInput, quizQuestions[i].answer)) {
      score++;
      alert("Correct! 🎉");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz finished!\nYour score: " + score + " out of " + quizQuestions.length);
  console.log("Final score: " + score + "/" + quizQuestions.length);
  return score;
}

// ---------- On-page version (used by index.html) ----------
if (typeof document !== "undefined" && document.getElementById("startBtn")) {
  const startScreen = document.getElementById("startScreen");
  const quizScreen = document.getElementById("quizScreen");
  const resultScreen = document.getElementById("resultScreen");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const questionText = document.getElementById("questionText");
  const answerInput = document.getElementById("answerInput");
  const submitBtn = document.getElementById("submitBtn");
  const nextBtn = document.getElementById("nextBtn");
  const feedback = document.getElementById("feedback");
  const scoreText = document.getElementById("scoreText");
  const resultMsg = document.getElementById("resultMsg");

  let current = 0;
  let score = 0;

  function show(screen) {
    [startScreen, quizScreen, resultScreen].forEach(function (s) {
      s.classList.add("hidden");
    });
    screen.classList.remove("hidden");
  }

  function showQuestion() {
    const total = quizQuestions.length;
    progressText.textContent = "Question " + (current + 1) + " of " + total;
    progressFill.style.width = (current / total) * 100 + "%";
    questionText.textContent = quizQuestions[current].question;
    answerInput.value = "";
    answerInput.disabled = false;
    feedback.textContent = "";
    feedback.className = "feedback";
    submitBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");
    answerInput.focus();
  }

  function startQuiz() {
    current = 0;
    score = 0;
    show(quizScreen);
    showQuestion();
  }

  function submitAnswer() {
    const correct = quizQuestions[current].answer;
    if (checkAnswer(answerInput.value, correct)) {
      score++;
      feedback.textContent = "Correct! 🎉";
      feedback.className = "feedback correct";
    } else {
      feedback.textContent = "Wrong! The correct answer is: " + correct;
      feedback.className = "feedback wrong";
    }
    answerInput.disabled = true;
    submitBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = current === quizQuestions.length - 1 ? "See Result" : "Next Question";
    nextBtn.focus();
  }

  function nextQuestion() {
    current++;
    if (current < quizQuestions.length) {
      showQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    progressFill.style.width = "100%";
    const total = quizQuestions.length;
    scoreText.textContent = score + " / " + total;
    if (score === total) {
      resultMsg.textContent = "Perfect score! Excellent work!";
    } else if (score >= total / 2) {
      resultMsg.textContent = "Good job! Keep practicing.";
    } else {
      resultMsg.textContent = "Don't give up, try again!";
    }
    show(resultScreen);
  }

  document.getElementById("startBtn").addEventListener("click", startQuiz);
  document.getElementById("restartBtn").addEventListener("click", startQuiz);
  submitBtn.addEventListener("click", submitAnswer);
  nextBtn.addEventListener("click", nextQuestion);
  answerInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !answerInput.disabled) submitAnswer();
  });
}
