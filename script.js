// Quiz data stored in JavaScript arrays
const QUIZ_TOPICS = [
  {
    id: "html-css",
    code: "TRACK 01",
    title: "HTML & CSS",
    description: "Semantic tags, Flexbox, Grid, and responsive layout architecture.",
    questions: [
      {
        question: "Which HTML5 element is best suited for self-contained content like a blog post or news card?",
        options: ["<div>", "<article>", "<span>", "<section>"],
        correctIndex: 1,
        explanation: "<article> represents independent, self-contained content that can be distributed on its own."
      },
      {
        question: "Which CSS property aligns flex items along the cross axis?",
        options: ["justify-content", "flex-direction", "align-items", "gap"],
        correctIndex: 2,
        explanation: "align-items controls alignment along the cross axis, while justify-content controls the main axis."
      },
      {
        question: "What does the CSS unit 'rem' stand for?",
        options: [
          "Relative Element Margin",
          "Root Em",
          "Responsive Em",
          "Rendered Element Measure"
        ],
        correctIndex: 1,
        explanation: "1rem equals the font size of the root <html> element."
      },
      {
        question: "Which HTML attribute provides alternative text when an image fails to load?",
        options: ["title", "src", "alt", "aria-label"],
        correctIndex: 2,
        explanation: "The alt attribute supplies accessible fallback text for screen readers and broken images."
      },
      {
        question: "In CSS Grid, what does 'grid-template-columns: repeat(3, 1fr)' create?",
        options: [
          "Three rows of 1px each",
          "Three equal-width columns",
          "One column repeated three times vertically",
          "Three columns fixed at 100px"
        ],
        correctIndex: 1,
        explanation: "The 1fr unit distributes available space equally across the 3 columns."
      },
      {
        question: "Which CSS property controls how an element is positioned relative to the viewport when scrolling?",
        options: ["position: absolute", "position: relative", "position: fixed", "position: static"],
        correctIndex: 2,
        explanation: "position: fixed pins an element relative to the browser viewport even as the page scrolls."
      },
      {
        question: "What is the purpose of the CSS 'box-sizing: border-box' rule?",
        options: [
          "Removes all margins around an element",
          "Includes padding and border inside the declared width and height",
          "Forces elements to render as inline-block",
          "Clips overflowing content inside the border"
        ],
        correctIndex: 1,
        explanation: "border-box ensures width and height include content, padding, and border, making layouts predictable."
      },
      {
        question: "Which HTML5 element should wrap the primary navigation links of a page?",
        options: ["<header>", "<nav>", "<aside>", "<menu>"],
        correctIndex: 1,
        explanation: "<nav> semantically identifies a section of major navigation links for browsers and assistive tech."
      },
      {
        question: "Which CSS pseudo-class applies styles when a keyboard user tabs onto an interactive element?",
        options: [":hover", ":active", ":focus-visible", ":checked"],
        correctIndex: 2,
        explanation: ":focus-visible targets keyboard focus indicators without triggering on routine mouse clicks."
      },
      {
        question: "What does the CSS 'z-index' property require on an element to take effect?",
        options: [
          "A display value of block",
          "A position value other than static (or flex/grid item)",
          "An explicit width and height",
          "An overflow: hidden declaration"
        ],
        correctIndex: 1,
        explanation: "z-index only applies to positioned elements (relative, absolute, fixed, sticky) or flex/grid children."
      }
    ]
  },
  {
    id: "javascript",
    code: "TRACK 02",
    title: "JavaScript",
    description: "DOM manipulation, array methods, events, and ES6+ fundamentals.",
    questions: [
      {
        question: "Which Array method creates a new array by transforming every element?",
        options: ["forEach()", "filter()", "map()", "reduce()"],
        correctIndex: 2,
        explanation: "map() returns a new array containing the results of calling a function on every element."
      },
      {
        question: "How do you attach a click handler to a button element in modern JavaScript?",
        options: [
          "btn.addEventListener('click', handler)",
          "btn.onEvent('click', handler)",
          "btn.listen('click', handler)",
          "document.click(btn, handler)"
        ],
        correctIndex: 0,
        explanation: "addEventListener('click', handler) is the standard DOM method for registering event listeners."
      },
      {
        question: "What is the result of typeof [] in JavaScript?",
        options: ["'array'", "'object'", "'list'", "'undefined'"],
        correctIndex: 1,
        explanation: "Arrays are specialized objects in JavaScript, so typeof [] returns 'object'. Use Array.isArray() to check."
      },
      {
        question: "Which keyword declares a block-scoped variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        correctIndex: 2,
        explanation: "const creates a block-scoped binding that cannot be reassigned."
      },
      {
        question: "Which DOM property safely inserts plain text without parsing HTML tags?",
        options: ["innerHTML", "outerHTML", "textContent", "insertAdjacentHTML"],
        correctIndex: 2,
        explanation: "textContent treats the value as plain text, preventing unintended HTML injection."
      },
      {
        question: "What does event.preventDefault() do inside a form submit listener?",
        options: [
          "Stops the browser from reloading or submitting the form by default",
          "Deletes all input values in the form",
          "Stops CSS animations on the page",
          "Prevents future event listeners from being attached"
        ],
        correctIndex: 0,
        explanation: "preventDefault() cancels the browser's default action (such as page navigation on form submit)."
      },
      {
        question: "Which Array method returns the first element that satisfies a predicate function?",
        options: ["filter()", "some()", "find()", "includes()"],
        correctIndex: 2,
        explanation: "find() returns the first matching element, or undefined if none match."
      },
      {
        question: "What is the difference between '==' and '===' in JavaScript?",
        options: [
          "=== checks both value and type without coercion",
          "== is faster than ===",
          "=== only works on numbers",
          "There is no difference in modern ES6"
        ],
        correctIndex: 0,
        explanation: "Strict equality (===) compares both value and type without implicit type conversion."
      },
      {
        question: "Which method converts a JavaScript object into a JSON string?",
        options: ["JSON.parse()", "JSON.stringify()", "Object.toJSON()", "String.fromJSON()"],
        correctIndex: 1,
        explanation: "JSON.stringify() serializes a JavaScript value or object into a JSON-formatted string."
      }
    ]
  },
  {
    id: "cs-dsa",
    code: "TRACK 03",
    title: "CS & DSA",
    description: "Data structures, graph traversal, and asymptotic complexity.",
    questions: [
      {
        question: "Which data structure follows the LIFO (Last-In, First-Out) principle?",
        options: ["Queue", "Stack", "Linked List", "Hash Table"],
        correctIndex: 1,
        explanation: "A Stack pushes and pops elements from the top, following Last-In, First-Out."
      },
      {
        question: "What is the average time complexity of Binary Search on a sorted array?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        correctIndex: 2,
        explanation: "Binary Search halves the search space on each step, giving O(log n) time complexity."
      },
      {
        question: "Which traversal visits the root node before its left and right subtrees?",
        options: ["Inorder", "Preorder", "Postorder", "Level-order"],
        correctIndex: 1,
        explanation: "Preorder traversal follows Root -> Left -> Right."
      },
      {
        question: "Which data structure is typically used to implement Breadth-First Search (BFS)?",
        options: ["Stack", "Queue", "Binary Heap", "Trie"],
        correctIndex: 1,
        explanation: "BFS explores neighbors level by level using a First-In, First-Out Queue."
      },
      {
        question: "What is the worst-case time complexity of looking up a key in an unsorted array?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
        correctIndex: 2,
        explanation: "In an unsorted array, you may need to scan all n elements, resulting in O(n)."
      },
      {
        question: "Which sorting algorithm has O(n log n) worst-case time complexity and uses divide-and-conquer?",
        options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"],
        correctIndex: 2,
        explanation: "Merge Sort splits the array in half recursively and merges sorted halves in O(n log n) worst-case time."
      },
      {
        question: "In a singly linked list, what is the time complexity of inserting a node at the head?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 0,
        explanation: "Updating the head pointer to a new node takes constant O(1) time."
      },
      {
        question: "Which data structure provides O(1) average-case lookup by key?",
        options: ["Binary Search Tree", "Hash Table", "Doubly Linked List", "Stack"],
        correctIndex: 1,
        explanation: "A Hash Table maps keys to bucket indices using a hash function for O(1) average lookup."
      },
      {
        question: "Which tree traversal on a Binary Search Tree yields elements in sorted ascending order?",
        options: ["Preorder", "Inorder", "Postorder", "Level-order"],
        correctIndex: 1,
        explanation: "Inorder traversal (Left -> Root -> Right) visits BST nodes in non-decreasing sorted order."
      },
      {
        question: "What causes a stack overflow error in recursive functions?",
        options: [
          "Using too many local arrays",
          "Missing or unreachable base case causing unbounded call frames",
          "Returning a null value",
          "Using a while loop inside recursion"
        ],
        correctIndex: 1,
        explanation: "Without a reachable base case, recursive calls exhaust the call stack memory."
      }
    ]
  },
  {
    id: "web-tech",
    code: "TRACK 04",
    title: "Web & Git",
    description: "HTTP protocols, DNS resolution, and Git version control.",
    questions: [
      {
        question: "Which HTTP status code indicates that a resource was not found?",
        options: ["200", "301", "404", "500"],
        correctIndex: 2,
        explanation: "404 Not Found means the server could not find the requested resource."
      },
      {
        question: "Which Git command stages modified files for the next commit?",
        options: ["git commit", "git add", "git push", "git init"],
        correctIndex: 1,
        explanation: "git add moves changes from the working directory into the staging area."
      },
      {
        question: "What does DNS stand for on the internet?",
        options: [
          "Data Network Service",
          "Domain Name System",
          "Digital Node Standard",
          "Dynamic Name Server"
        ],
        correctIndex: 1,
        explanation: "The Domain Name System translates human-readable domain names into IP addresses."
      },
      {
        question: "Which Git command creates a local copy of a remote GitHub repository?",
        options: ["git clone", "git fork", "git pull", "git branch"],
        correctIndex: 0,
        explanation: "git clone downloads a remote repository and sets up its Git history locally."
      },
      {
        question: "Which protocol encrypts HTTP traffic between a browser and a server?",
        options: ["FTP", "SMTP", "HTTPS", "SSH"],
        correctIndex: 2,
        explanation: "HTTPS uses TLS/SSL encryption to secure HTTP communication."
      },
      {
        question: "Which Git command displays the commit history of the current branch?",
        options: ["git status", "git log", "git diff", "git remote"],
        correctIndex: 1,
        explanation: "git log lists commits in reverse chronological order for the active branch."
      },
      {
        question: "Which HTTP method is conventionally used to retrieve data without modifying server state?",
        options: ["POST", "PUT", "GET", "DELETE"],
        correctIndex: 2,
        explanation: "GET requests are safe and idempotent, used strictly for reading resources."
      },
      {
        question: "What does 'git status' report?",
        options: [
          "The size of the remote GitHub repository",
          "Untracked, modified, and staged files in the working tree",
          "All deleted branches on the remote",
          "The CPU usage of Git"
        ],
        correctIndex: 1,
        explanation: "git status shows the current branch and which files are staged, unstaged, or untracked."
      },
      {
        question: "What is the role of Cross-Origin Resource Sharing (CORS) in browsers?",
        options: [
          "Compressing images before download",
          "Controlling whether a web page can request resources from another origin",
          "Caching CSS files in localStorage",
          "Encrypting cookies on the client"
        ],
        correctIndex: 1,
        explanation: "CORS headers let servers specify which external origins are permitted to read responses."
      },
      {
        question: "Which Git command fetches changes from a remote repository and merges them into your current branch?",
        options: ["git push", "git pull", "git init", "git tag"],
        correctIndex: 1,
        explanation: "git pull combines git fetch and git merge (or rebase) to update your local branch."
      }
    ]
  }
];

const OPTION_LETTERS = ["A", "B", "C", "D"];

// Application state
const state = {
  selectedTopic: null,
  currentIndex: 0,
  score: 0,
  answeredCurrent: false,
  history: []
};

// DOM references
const scrollProgress = document.getElementById("scroll-progress");
const heroScene = document.getElementById("hero-scene");
const heroCube = document.getElementById("hero-cube");

const topicScreen = document.getElementById("topic-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const headerBadge = document.getElementById("header-badge");
const topicGrid = document.getElementById("topic-grid");

const questionCounter = document.getElementById("question-counter");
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

// --- Motion & 3D Interactions ---

function initScrollAnimations() {
  const revealElements = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(index * 60, 240)}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      scrollProgress.style.width = `${pct}%`;

      if (heroCube && scrollTop < 700) {
        const rotateOffset = scrollTop * 0.14;
        heroCube.style.marginTop = `${scrollTop * 0.05}px`;
        heroScene.style.transform = `translateY(${scrollTop * 0.04}px) rotateZ(${rotateOffset * 0.08}deg)`;
      }
    },
    { passive: true }
  );
}

function attachTiltEffect(element, maxTilt = 6) {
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

// --- Quiz Core Logic ---

function showScreen(targetScreen) {
  [topicScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.classList.toggle("hidden", screen !== targetScreen);
    screen.classList.toggle("active", screen === targetScreen);
  });
}

function renderTopics() {
  topicGrid.innerHTML = "";
  QUIZ_TOPICS.forEach((topic) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "topic-card";
    card.setAttribute("role", "listitem");

    card.innerHTML = `
      <span class="topic-code">${topic.code}</span>
      <span class="topic-title">${topic.title}</span>
      <span class="topic-desc">${topic.description}</span>
      <span class="topic-meta">${topic.questions.length} Questions &rarr;</span>
    `;

    attachTiltEffect(card, 5);
    card.addEventListener("click", () => startQuiz(topic));
    topicGrid.appendChild(card);
  });
}

function startQuiz(topic) {
  state.selectedTopic = topic;
  state.currentIndex = 0;
  state.score = 0;
  state.answeredCurrent = false;
  state.history = [];

  headerBadge.textContent = topic.title;
  headerBadge.classList.remove("hidden");

  showScreen(quizScreen);
  renderCurrentQuestion();
}

function renderCurrentQuestion() {
  const questions = state.selectedTopic.questions;
  const current = questions[state.currentIndex];
  const total = questions.length;

  state.answeredCurrent = false;
  nextBtn.disabled = true;
  nextBtn.textContent = state.currentIndex === total - 1 ? "Finish Quiz" : "Next Question";

  questionCounter.textContent = `Question ${state.currentIndex + 1} of ${total}`;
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

  const current = state.selectedTopic.questions[state.currentIndex];
  const isCorrect = selectedIndex === current.correctIndex;

  if (isCorrect) {
    state.score += 1;
    liveScore.textContent = `Score: ${state.score}`;
  }

  state.history.push({
    question: current.question,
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

  const total = state.selectedTopic.questions.length;
  const completedPercent = Math.round(((state.currentIndex + 1) / total) * 100);
  progressFill.style.width = `${completedPercent}%`;
  progressTrack.setAttribute("aria-valuenow", String(completedPercent));

  nextBtn.disabled = false;
  nextBtn.focus();
}

function handleNextClick() {
  const total = state.selectedTopic.questions.length;
  if (state.currentIndex < total - 1) {
    state.currentIndex += 1;
    renderCurrentQuestion();
  } else {
    renderResults();
  }
}

function renderResults() {
  const total = state.selectedTopic.questions.length;
  const correct = state.score;
  const wrong = total - correct;
  const percent = Math.round((correct / total) * 100);

  scorePercentage.textContent = `${percent}%`;
  statCorrect.textContent = String(correct);
  statWrong.textContent = String(wrong);
  statTotal.textContent = String(total);

  if (percent === 100) {
    resultMessage.textContent = "Complete accuracy across every prompt in this track.";
  } else if (percent >= 80) {
    resultMessage.textContent = "Strong performance. Review the audit below for any missed details.";
  } else if (percent >= 60) {
    resultMessage.textContent = "Solid baseline. Check the audit below and retake when ready.";
  } else {
    resultMessage.textContent = "Review the explanations below and try the track again.";
  }

  reviewList.innerHTML = "";
  state.history.forEach((entry, idx) => {
    const li = document.createElement("li");
    li.className = `review-item ${entry.isCorrect ? "is-correct" : "is-wrong"}`;

    const qEl = document.createElement("div");
    qEl.className = "review-q";
    qEl.textContent = `${idx + 1}. ${entry.question}`;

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

// Initialize
document.querySelectorAll(".tilt-card").forEach((card) => attachTiltEffect(card, 5));
initScrollAnimations();
initHeroPointerParallax();
renderTopics();
