let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let questionTimer = null;
let overallTimer = null;
let questionTimeLeft = 20;
let overallTimeLeft = 30 * 60;
let playerName = "";
let selectedCategory = "all";
let questionStartTime = 0;

// DOM Elements
const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  results: document.getElementById("results-screen"),
};

const elements = {
  playerName: document.getElementById("player-name"),
  startBtn: document.getElementById("start-btn"),
  nextBtn: document.getElementById("next-btn"),
  restartBtn: document.getElementById("restart-btn"),
  overallTime: document.getElementById("overall-time"),
  questionTime: document.getElementById("question-time"),
  questionCounter: document.getElementById("question-counter"),
  scoreDisplay: document.getElementById("score-display"),
  progressFill: document.getElementById("progress-fill"),
  questionCategory: document.getElementById("question-category"),
  questionText: document.getElementById("question-text"),
  answersGrid: document.getElementById("answers-grid"),
  playerDisplay: document.getElementById("player-display"),
  finalScore: document.getElementById("final-score"),
  scoreCircle: document.getElementById("score-circle"),
  correctCount: document.getElementById("correct-count"),
  wrongCount: document.getElementById("wrong-count"),
  timeBonus: document.getElementById("time-bonus"),
  leaderboardList: document.getElementById("leaderboard-list"),
};

// Initialize Particles
function createParticles() {
  const container = document.getElementById("particles");
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 15 + "s";
    particle.style.animationDuration = 15 + Math.random() * 10 + "s";
    container.appendChild(particle);
  }
}

// Category Selection
document.querySelectorAll(".category-tag").forEach((tag) => {
  tag.addEventListener("click", () => {
    document
      .querySelectorAll(".category-tag")
      .forEach((t) => t.classList.remove("active"));
    tag.classList.add("active");
    selectedCategory = tag.dataset.category;
  });
});

// Sound Effects (using Web Audio API for better performance)
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  if (type === "correct") {
    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.3,
    );
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  } else if (type === "wrong") {
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      100,
      audioContext.currentTime + 0.3,
    );
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.3,
    );
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  } else if (type === "tick") {
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.05,
    );
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.05);
  }
}

// Confetti Effect
function fireConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ["#6366f1", "#ec4899", "#06b6d4", "#10b981", "#f59e0b"];

  for (let i = 0; i < 200; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      rotation: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 10 + 5,
      speed: Math.random() * 3 + 2,
      rotationSpeed: Math.random() * 10 - 5,
    });
  }

  let animationId;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();

      p.y += p.speed;
      p.rotation += p.rotationSpeed;

      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    });

    animationId = requestAnimationFrame(animate);
  }

  animate();

  setTimeout(() => {
    cancelAnimationFrame(animationId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 5000);
}

// Screen Management
function showScreen(screenName) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[screenName].classList.add("active");
}

// Game Logic
function startGame() {
  playerName = elements.playerName.value.trim();
  if (!playerName) {
    elements.playerName.style.borderColor = "var(--error)";
    setTimeout(() => (elements.playerName.style.borderColor = ""), 1000);
    return;
  }

  // Filter questions by category
  if (selectedCategory === "all") {
    currentQuestions = [...questions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 30);
  } else {
    const filtered = questions.filter((q) => q.category === selectedCategory);
    currentQuestions = filtered
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(30, filtered.length));
  }

  currentQuestionIndex = 0;
  score = 0;
  correctAnswers = 0;
  wrongAnswers = 0;
  overallTimeLeft = 30 * 60;

  showScreen("quiz");
  startOverallTimer();
  loadQuestion();
}

function loadQuestion() {
  const question = currentQuestions[currentQuestionIndex];
  questionTimeLeft = 20;
  questionStartTime = Date.now();

  // Update UI
  elements.questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
  elements.scoreDisplay.textContent = `Score: ${score}`;
  elements.progressFill.style.width = `${(currentQuestionIndex / currentQuestions.length) * 100}%`;
  elements.questionCategory.textContent = question.category.toUpperCase();
  elements.questionText.textContent = question.question;
  elements.nextBtn.classList.remove("show");

  // Clear and create answer buttons
  elements.answersGrid.innerHTML = "";
  const shuffledAnswers = [...question.answers].sort(() => Math.random() - 0.5);

  shuffledAnswers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = answer.text;
    btn.dataset.correct = answer.correct;
    btn.style.animationDelay = `${index * 0.1}s`;
    btn.addEventListener("click", () => selectAnswer(btn, answer.correct));
    elements.answersGrid.appendChild(btn);
  });

  startQuestionTimer();
}

function startQuestionTimer() {
  clearInterval(questionTimer);
  updateQuestionTimerDisplay();

  questionTimer = setInterval(() => {
    questionTimeLeft--;
    updateQuestionTimerDisplay();

    if (questionTimeLeft <= 3 && questionTimeLeft > 0) {
      playSound("tick");
    }

    if (questionTimeLeft <= 0) {
      clearInterval(questionTimer);
      handleTimeUp();
    }
  }, 1000);
}

function updateQuestionTimerDisplay() {
  elements.questionTime.textContent = questionTimeLeft;
  elements.questionTime.classList.remove("warning", "danger");

  if (questionTimeLeft <= 5) {
    elements.questionTime.classList.add("danger");
  } else if (questionTimeLeft <= 10) {
    elements.questionTime.classList.add("warning");
  }
}

function startOverallTimer() {
  clearInterval(overallTimer);
  updateOverallTimerDisplay();

  overallTimer = setInterval(() => {
    overallTimeLeft--;
    updateOverallTimerDisplay();

    if (overallTimeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function updateOverallTimerDisplay() {
  const minutes = Math.floor(overallTimeLeft / 60);
  const seconds = overallTimeLeft % 60;
  elements.overallTime.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function selectAnswer(btn, isCorrect) {
  clearInterval(questionTimer);

  // Calculate time bonus
  const timeTaken = (Date.now() - questionStartTime) / 1000;
  const timeBonus = Math.max(0, Math.floor((20 - timeTaken) * 5));

  // Disable all buttons
  document.querySelectorAll(".answer-btn").forEach((b) => {
    b.disabled = true;
    if (b.dataset.correct === "true") {
      b.classList.add("correct");
    }
  });

  if (isCorrect) {
    btn.classList.add("correct");
    score += 100 + timeBonus;
    correctAnswers++;
    playSound("correct");
  } else {
    btn.classList.add("wrong");
    wrongAnswers++;
    playSound("wrong");
  }

  elements.scoreDisplay.textContent = `Score: ${score}`;
  elements.nextBtn.classList.add("show");
}

function handleTimeUp() {
  document.querySelectorAll(".answer-btn").forEach((b) => {
    b.disabled = true;
    if (b.dataset.correct === "true") {
      b.classList.add("correct");
    }
  });
  wrongAnswers++;
  playSound("wrong");
  elements.nextBtn.classList.add("show");
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuestions.length) {
    loadQuestion();
  } else {
    endGame();
  }
}

function endGame() {
  clearInterval(questionTimer);
  clearInterval(overallTimer);

  const percentage = Math.round(
    (correctAnswers / currentQuestions.length) * 100,
  );
  const timeBonus = Math.floor(overallTimeLeft / 10);
  const finalScore = score + timeBonus;

  // Save score
  saveScore(playerName, finalScore, correctAnswers, currentQuestions.length);

  // Update results screen
  elements.playerDisplay.textContent = `Player: ${playerName}`;
  elements.finalScore.textContent = `${percentage}%`;
  elements.correctCount.textContent = correctAnswers;
  elements.wrongCount.textContent = wrongAnswers;
  elements.timeBonus.textContent = timeBonus;

  // Animate score circle
  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (percentage / 100) * circumference;
  setTimeout(() => {
    elements.scoreCircle.style.strokeDashoffset = offset;
  }, 500);

  // Load leaderboard
  loadLeaderboard();

  showScreen("results");

  if (percentage >= 70) {
    fireConfetti();
  }
}

function saveScore(name, score, correct, total) {
  const scores = JSON.parse(localStorage.getItem("codeMasterScores") || "[]");
  scores.push({
    name,
    score,
    correct,
    total,
    date: new Date().toISOString(),
    category: selectedCategory,
  });
  scores.sort((a, b) => b.score - a.score);
  localStorage.setItem("codeMasterScores", JSON.stringify(scores.slice(0, 10)));
}

function loadLeaderboard() {
  const scores = JSON.parse(localStorage.getItem("codeMasterScores") || "[]");
  elements.leaderboardList.innerHTML = "";

  scores.slice(0, 5).forEach((entry, index) => {
    const item = document.createElement("div");
    item.className = "leaderboard-item";

    const rankClass =
      index === 0
        ? "gold"
        : index === 1
          ? "silver"
          : index === 2
            ? "bronze"
            : "other";

    item.innerHTML = `
                    <div class="leaderboard-rank ${rankClass}">${index + 1}</div>
                    <div class="leaderboard-name">${entry.name}</div>
                    <div class="leaderboard-score">${entry.score}</div>
                `;

    elements.leaderboardList.appendChild(item);
  });
}

function restartGame() {
  elements.playerName.value = "";
  showScreen("start");
}

// Event Listeners
elements.startBtn.addEventListener("click", startGame);
elements.nextBtn.addEventListener("click", nextQuestion);
elements.restartBtn.addEventListener("click", restartGame);

elements.playerName.addEventListener("keypress", (e) => {
  if (e.key === "Enter") startGame();
});

// Initialize
createParticles();
