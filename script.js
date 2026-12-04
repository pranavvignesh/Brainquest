// BrainQuest Application Logic
// Uses QUIZ_TOPICS & DIFFICULTY_TIERS arrays from questions-data.js

const OPTION_LETTERS = ["A", "B", "C", "D"];
const STORAGE_KEY = "brainquest_analytics_v1";

// Application state
const state = {
  selectedTier: "All",
  sessionLength: 10,
  selectedTopic: null,
  activeQuestions: [],
  currentIndex: 0,
  score: 0,
  answeredCurrent: false,
  history: []
};

// DOM references
const openingCurtain = document.getElementById("opening-curtain");
const scrollProgress = document.getElementById("scroll-progress");
const heroScene = document.getElementById("hero-scene");
const heroCube = document.getElementById("hero-cube");

const tierPills = document.getElementById("tier-pills");
const lengthPills = document.getElementById("length-pills");
const topicSubcopy = document.getElementById("topic-subcopy");

const topicScreen = document.getElementById("topic-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const headerBadge = document.getElementById("header-badge");
const topicGrid = document.getElementById("topic-grid");

const questionCounter = document.getElementById("question-counter");
const questionTierBadge = document.getElementById("question-tier-badge");
const liveScore = document.getElementById("live-score");
const progressTrack = document.querySelector(".progress-track");
const progressFill = document.getElementById("progress-fill");
const questionBlock = document.getElementById("question-block");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const feedbackBanner = document.getElementById("feedback-banner");

const quitBtn = document.getElementById("quit-btn");
const nextBtn = document.getElementById("next-btn");

const scorePercentage = document.getElementById("score-percentage");
const resultMessage = document.getElementById("result-message");
const statCorrect = document.getElementById("stat-correct");
const statWrong = document.getElementById("stat-wrong");
const statTotal = document.getElementById("stat-total");
const reviewList = document.getElementById("review-list");

const retryBtn = document.getElementById("retry-btn");
const homeBtn = document.getElementById("home-btn");

// Analytics DOM references
const resetAnalyticsBtn = document.getElementById("reset-analytics-btn");
const kpiAvgMark = document.getElementById("kpi-avg-mark");
const kpiStatusBadge = document.getElementById("kpi-status-badge");
const kpiAttempts = document.getElementById("kpi-attempts");
const kpiAnswered = document.getElementById("kpi-answered");
const kpiCorrectSub = document.getElementById("kpi-correct-sub");
const kpiTopTier = document.getElementById("kpi-top-tier");
const trackBars = document.getElementById("track-bars");
const trendSvg = document.getElementById("trend-svg");
const trendEmpty = document.getElementById("trend-empty");
const trendCaption = document.getElementById("trend-caption");
const tierMasteryGrid = document.getElementById("tier-mastery-grid");

// --- Opening Effect & Motion ---

function initOpeningCurtain() {
  if (!openingCurtain) {
    document.body.classList.remove("is-loading");
    return;
  }

  window.setTimeout(() => {
    openingCurtain.classList.add("is-open");
    document.body.classList.remove("is-loading");
  }, 750);

  window.setTimeout(() => {
    openingCurtain.style.display = "none";
  }, 1550);
}

function initScrollAnimations() {
  const revealElements = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(index * 55, 220)}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      scrollProgress.style.width = `${pct}%`;

      if (heroCube && heroScene && scrollTop < 700) {
        const rotateOffset = scrollTop * 0.14;
        heroCube.style.marginTop = `${scrollTop * 0.05}px`;
        heroScene.style.transform = `translateY(${scrollTop * 0.04}px) rotateZ(${rotateOffset * 0.08}deg)`;
      }
    },
    { passive: true }
  );
}

function attachTiltEffect(element, maxTilt = 5) {
  element.addEventListener("mousemove", (event) => {
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * maxTilt * 2;
    const rotateX = -y * maxTilt * 2;
    element.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`;
  });

  element.addEventListener("mouseleave", () => {
    element.style.transform = "";
  });
}

function initHeroPointerParallax() {
  if (!heroScene || !heroCube) return;
  heroScene.addEventListener("mousemove", (event) => {
    const rect = heroScene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroCube.style.animationPlayState = "paused";
    heroCube.style.transform = `rotateX(${(-y * 36).toFixed(1)}deg) rotateY(${(x * 48 + 25).toFixed(1)}deg)`;
  });

  heroScene.addEventListener("mouseleave", () => {
    heroCube.style.animationPlayState = "running";
    heroCube.style.transform = "";
  });
}

// --- Analytics Storage & Rendering ---

function getEmptyAnalytics() {
  const tierStats = {};
  DIFFICULTY_TIERS.forEach((tier) => {
    tierStats[tier] = { correct: 0, total: 0 };
  });
  return {
    attempts: [],
    tierStats
  };
}

function loadAnalytics() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getEmptyAnalytics();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.attempts)) return getEmptyAnalytics();
    return parsed;
  } catch {
    return getEmptyAnalytics();
  }
}

function saveAnalytics(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function recordQuizAttempt(topic, tier, correct, total, history) {
  const analytics = loadAnalytics();
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  analytics.attempts.push({
    trackId: topic.id,
    trackTitle: topic.title,
    tier,
    correct,
    total,
    percent,
    timestamp: Date.now()
  });

  if (!analytics.tierStats) analytics.tierStats = {};
  history.forEach((entry) => {
    const t = entry.difficulty || "Primer";
    if (!analytics.tierStats[t]) analytics.tierStats[t] = { correct: 0, total: 0 };
    analytics.tierStats[t].total += 1;
    if (entry.isCorrect) analytics.tierStats[t].correct += 1;
  });

  saveAnalytics(analytics);
  renderAnalytics();
}

function getStandingLabel(avg) {
  if (avg >= 85) return "Distinction";
  if (avg >= 70) return "Proficient";
  if (avg >= 50) return "Developing";
  return "Needs Review";
}

function renderAnalytics() {
  const analytics = loadAnalytics();
  const attempts = analytics.attempts;

  const totalAttempts = attempts.length;
  const totalAnswered = attempts.reduce((sum, a) => sum + a.total, 0);
  const totalCorrect = attempts.reduce((sum, a) => sum + a.correct, 0);
  const overallAvg = totalAttempts > 0
    ? Math.round(attempts.reduce((sum, a) => sum + a.percent, 0) / totalAttempts)
    : 0;

  kpiAvgMark.textContent = `${overallAvg}%`;
  kpiStatusBadge.textContent = totalAttempts > 0 ? getStandingLabel(overallAvg) : "Ready to start";
  kpiAttempts.textContent = String(totalAttempts);
  kpiAnswered.textContent = String(totalAnswered);
  kpiCorrectSub.textContent = `${totalCorrect} correct`;

  // Highest tier cleared (>= 60%)
  let topTier = "—";
  DIFFICULTY_TIERS.forEach((tier) => {
    const st = analytics.tierStats?.[tier];
    if (st && st.total > 0 && (st.correct / st.total) * 100 >= 60) {
      topTier = tier;
    }
  });
  kpiTopTier.textContent = topTier;

  // 1. Track Average Bar Chart
  trackBars.innerHTML = "";
  QUIZ_TOPICS.forEach((topic) => {
    const trackAttempts = attempts.filter((a) => a.trackId === topic.id);
    const avg = trackAttempts.length > 0
      ? Math.round(trackAttempts.reduce((s, a) => s + a.percent, 0) / trackAttempts.length)
      : 0;

    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <div class="bar-row-top">
        <span class="bar-row-name">${topic.title}</span>
        <span class="bar-row-val">${trackAttempts.length > 0 ? `${avg}% (${trackAttempts.length})` : "No attempts"}</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width: ${avg}%"></div>
      </div>
    `;
    trackBars.appendChild(row);
  });

  // 2. Score Progression SVG Line Chart
  renderTrendChart(attempts);

  // 3. Difficulty Tier Mastery Grid
  tierMasteryGrid.innerHTML = "";
  DIFFICULTY_TIERS.forEach((tier) => {
    const st = analytics.tierStats?.[tier] || { correct: 0, total: 0 };
    const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;

    const box = document.createElement("div");
    box.className = "tier-stat-box";
    box.innerHTML = `
      <span class="tier-stat-name">${tier}</span>
      <strong class="tier-stat-pct">${st.total > 0 ? `${pct}%` : "—"}</strong>
      <div class="tier-stat-bar"><span style="width: ${pct}%"></span></div>
    `;
    tierMasteryGrid.appendChild(box);
  });
}

function renderTrendChart(attempts) {
  const recent = attempts.slice(-10);
  trendSvg.innerHTML = "";

  const width = 420;
  const height = 170;
  const padLeft = 34;
  const padRight = 14;
  const padTop = 16;
  const padBottom = 26;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  // Draw horizontal gridlines (0%, 50%, 100%)
  [0, 50, 100].forEach((val) => {
    const y = padTop + plotH - (val / 100) * plotH;
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", String(padLeft));
    line.setAttribute("x2", String(width - padRight));
    line.setAttribute("y1", String(y));
    line.setAttribute("y2", String(y));
    line.setAttribute("class", "trend-grid-line");
    trendSvg.appendChild(line);

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", "2");
    label.setAttribute("y", String(y + 3));
    label.setAttribute("class", "trend-axis-label");
    label.textContent = `${val}%`;
    trendSvg.appendChild(label);
  });

  if (recent.length === 0) {
    trendEmpty.classList.remove("hidden");
    trendCaption.textContent = "RECENT ATTEMPTS";
    return;
  }

  trendEmpty.classList.add("hidden");
  trendCaption.textContent = `LAST ${recent.length} ATTEMPT${recent.length > 1 ? "S" : ""}`;

  const points = recent.map((item, idx) => {
    const x = recent.length === 1
      ? padLeft + plotW / 2
      : padLeft + (idx / (recent.length - 1)) * plotW;
    const y = padTop + plotH - (item.percent / 100) * plotH;
    return { x, y, percent: item.percent, index: idx + 1 };
  });

  if (points.length > 1) {
    const lineD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
    const baseY = padTop + plotH;
    const areaD = `${lineD} L ${points[points.length - 1].x.toFixed(1)} ${baseY} L ${points[0].x.toFixed(1)} ${baseY} Z`;

    const area = document.createElementNS("http://www.w3.org/2000/svg", "path");
    area.setAttribute("d", areaD);
    area.setAttribute("class", "trend-area");
    trendSvg.appendChild(area);

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", lineD);
    path.setAttribute("class", "trend-line");
    trendSvg.appendChild(path);
  }

  points.forEach((p) => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", p.x.toFixed(1));
    circle.setAttribute("cy", p.y.toFixed(1));
    circle.setAttribute("r", "4");
    circle.setAttribute("class", "trend-dot");

    const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
    title.textContent = `Attempt ${p.index}: ${p.percent}%`;
    circle.appendChild(title);
    trendSvg.appendChild(circle);

    const xLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
    xLabel.setAttribute("x", p.x.toFixed(1));
    xLabel.setAttribute("y", String(height - 6));
    xLabel.setAttribute("text-anchor", "middle");
    xLabel.setAttribute("class", "trend-axis-label");
    xLabel.textContent = `#${p.index}`;
    trendSvg.appendChild(xLabel);
  });
}

// --- Quiz Configuration & Core Logic ---

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getFilteredQuestions(topic) {
  if (state.selectedTier === "All") {
    return topic.questions;
  }
  return topic.questions.filter((q) => q.difficulty === state.selectedTier);
}

function renderTierPills() {
  const tiers = ["All", ...DIFFICULTY_TIERS];
  tierPills.innerHTML = "";

  tiers.forEach((tier) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn${state.selectedTier === tier ? " is-selected" : ""}`;
    btn.textContent = tier === "All" ? "All Tiers" : tier;
    btn.addEventListener("click", () => {
      state.selectedTier = tier;
      renderTierPills();
      renderTopics();
    });
    tierPills.appendChild(btn);
  });
}

function initLengthPills() {
  lengthPills.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.sessionLength = Number(btn.dataset.length);
      lengthPills.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      renderTopics();
    });
  });
}

function showScreen(targetScreen) {
  [topicScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.classList.toggle("hidden", screen !== targetScreen);
    screen.classList.toggle("active", screen === targetScreen);
  });
}

function renderTopics() {
  topicGrid.innerHTML = "";
  const tierLabel = state.selectedTier === "All" ? "Mixed Tiers" : state.selectedTier;

  topicSubcopy.textContent = `Active filter: ${tierLabel}. Move your cursor over a track card for 3D depth, then click to begin.`;

  QUIZ_TOPICS.forEach((topic) => {
    const pool = getFilteredQuestions(topic);
    const sessionCount = state.sessionLength === 0
      ? pool.length
      : Math.min(state.sessionLength, pool.length);

    const card = document.createElement("button");
    card.type = "button";
    card.className = "topic-card";
    card.setAttribute("role", "listitem");

    card.innerHTML = `
      <span class="topic-code">${topic.code} &middot; ${pool.length} IN POOL</span>
      <span class="topic-title">${topic.title}</span>
      <span class="topic-desc">${topic.description}</span>
      <span class="topic-meta">Start ${sessionCount}-Question Session &rarr;</span>
    `;

    attachTiltEffect(card, 5);
    card.addEventListener("click", () => startQuiz(topic));
    topicGrid.appendChild(card);
  });
}

function startQuiz(topic) {
  const pool = shuffleArray(getFilteredQuestions(topic));
  const limit = state.sessionLength === 0 ? pool.length : Math.min(state.sessionLength, pool.length);

  state.selectedTopic = topic;
  state.activeQuestions = pool.slice(0, limit);
  state.currentIndex = 0;
  state.score = 0;
  state.answeredCurrent = false;
  state.history = [];

  headerBadge.textContent = `${topic.title} · ${state.selectedTier}`;
  headerBadge.classList.remove("hidden");

  showScreen(quizScreen);
  renderCurrentQuestion();
}

function renderCurrentQuestion() {
  const questions = state.activeQuestions;
  const current = questions[state.currentIndex];
  const total = questions.length;

  state.answeredCurrent = false;
  nextBtn.disabled = true;
  nextBtn.textContent = state.currentIndex === total - 1 ? "Finish Quiz" : "Next Question";

  questionCounter.textContent = `Question ${state.currentIndex + 1} of ${total}`;
  questionTierBadge.textContent = current.difficulty;
  liveScore.textContent = `Score: ${state.score}`;

  const progressPercent = Math.round((state.currentIndex / total) * 100);
  progressFill.style.width = `${progressPercent}%`;
  progressTrack.setAttribute("aria-valuenow", String(progressPercent));

  questionBlock.classList.remove("is-entering");
  void questionBlock.offsetWidth;
  questionBlock.classList.add("is-entering");

  questionText.textContent = current.question;
  feedbackBanner.className = "feedback-banner hidden";
  feedbackBanner.textContent = "";

  optionsList.innerHTML = "";
  current.options.forEach((optionText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.index = String(idx);

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = OPTION_LETTERS[idx];

    const labelSpan = document.createElement("span");
    labelSpan.textContent = optionText;

    btn.appendChild(letterSpan);
    btn.appendChild(labelSpan);

    btn.addEventListener("click", () => handleAnswerSelect(idx));
    optionsList.appendChild(btn);
  });
}

function handleAnswerSelect(selectedIndex) {
  if (state.answeredCurrent) return;
  state.answeredCurrent = true;

  const current = state.activeQuestions[state.currentIndex];
  const isCorrect = selectedIndex === current.correctIndex;

  if (isCorrect) {
    state.score += 1;
    liveScore.textContent = `Score: ${state.score}`;
  }

  state.history.push({
    question: current.question,
    difficulty: current.difficulty,
    selectedOption: current.options[selectedIndex],
    correctOption: current.options[current.correctIndex],
    isCorrect
  });

  const optionButtons = optionsList.querySelectorAll(".option-btn");
  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === current.correctIndex) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  feedbackBanner.classList.remove("hidden", "correct", "wrong");
  feedbackBanner.classList.add(isCorrect ? "correct" : "wrong");
  feedbackBanner.textContent = `${isCorrect ? "Correct." : "Incorrect."} ${current.explanation}`;

  const total = state.activeQuestions.length;
  const completedPercent = Math.round(((state.currentIndex + 1) / total) * 100);
  progressFill.style.width = `${completedPercent}%`;
  progressTrack.setAttribute("aria-valuenow", String(completedPercent));

  nextBtn.disabled = false;
  nextBtn.focus();
}

function handleNextClick() {
  const total = state.activeQuestions.length;
  if (state.currentIndex < total - 1) {
    state.currentIndex += 1;
    renderCurrentQuestion();
  } else {
    renderResults();
  }
}

function renderResults() {
  const total = state.activeQuestions.length;
  const correct = state.score;
  const wrong = total - correct;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  recordQuizAttempt(state.selectedTopic, state.selectedTier, correct, total, state.history);

  scorePercentage.textContent = `${percent}%`;
  statCorrect.textContent = String(correct);
  statWrong.textContent = String(wrong);
  statTotal.textContent = String(total);

  if (percent === 100) {
    resultMessage.textContent = "Complete accuracy across every prompt in this session.";
  } else if (percent >= 80) {
    resultMessage.textContent = "Strong performance. Your average mark and trend graph have been updated.";
  } else if (percent >= 60) {
    resultMessage.textContent = "Solid baseline. Check the audit below and retake when ready.";
  } else {
    resultMessage.textContent = "Review the explanations below and try a Primer or Starter tier session.";
  }

  reviewList.innerHTML = "";
  state.history.forEach((entry, idx) => {
    const li = document.createElement("li");
    li.className = `review-item ${entry.isCorrect ? "is-correct" : "is-wrong"}`;

    const qEl = document.createElement("div");
    qEl.className = "review-q";
    qEl.textContent = `${idx + 1}. [${entry.difficulty}] ${entry.question}`;

    const aEl = document.createElement("div");
    aEl.className = "review-a";
    aEl.textContent = entry.isCorrect
      ? `Selected: ${entry.selectedOption} (Correct)`
      : `Selected: ${entry.selectedOption} — Expected: ${entry.correctOption}`;

    li.appendChild(qEl);
    li.appendChild(aEl);
    reviewList.appendChild(li);
  });

  showScreen(resultScreen);
}

// Event listeners
nextBtn.addEventListener("click", handleNextClick);

quitBtn.addEventListener("click", () => {
  headerBadge.classList.add("hidden");
  showScreen(topicScreen);
});

retryBtn.addEventListener("click", () => {
  if (state.selectedTopic) {
    startQuiz(state.selectedTopic);
  }
});

homeBtn.addEventListener("click", () => {
  headerBadge.classList.add("hidden");
  showScreen(topicScreen);
});

resetAnalyticsBtn.addEventListener("click", () => {
  saveAnalytics(getEmptyAnalytics());
  renderAnalytics();
});

// Initialize
initOpeningCurtain();
document.querySelectorAll(".tilt-card").forEach((card) => attachTiltEffect(card, 4));
initScrollAnimations();
initHeroPointerParallax();
renderTierPills();
initLengthPills();
renderTopics();
renderAnalytics();
