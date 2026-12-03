document.addEventListener("DOMContentLoaded", () => {
  const statusBar = document.getElementById("status-bar");
  const infoPanel = document.getElementById("info-panel");
  const panelTitle = document.getElementById("panel-title");
  const panelBody = document.getElementById("panel-body");
  const closePanelBtn = document.getElementById("close-panel-btn");
  const programSideBtn = document.getElementById("program-side-btn");

  const targetBook = document.getElementById("target-book");
  const targetCar = document.getElementById("target-car");
  const targetProgram = document.getElementById("target-program");

  let activeMode = null; // "book" | "car" | "program" | null

  const QUIZ_CONTENT = {
    book: {
      title: "Atomic Habits — Concept Check (3 Questions)",
      summary: "Small 1% daily improvements compound to 37.78x growth over a year after crossing the Plateau of Latent Potential.",
      questions: [
        {
          q: "1. What is the mathematical result of improving by 1% every day for one full year?",
          options: ["3.65x better", "37.78x better", "10.00x better"],
          answer: 1
        },
        {
          q: "2. What does James Clear call the early phase where effort produces no visible results yet?",
          options: ["Valley of Disappointment", "Cue-Craving Loop", "Habit Stacking Zone"],
          answer: 0
        },
        {
          q: "3. Which four laws govern the habit loop in Atomic Habits?",
          options: [
            "Plan, Execute, Measure, Repeat",
            "Obvious, Attractive, Easy, Satisfying",
            "Trigger, Focus, Reward, Reset"
          ],
          answer: 1
        }
      ]
    },
    program: {
      title: "Java Program (class del) — Summary & Quiz",
      summary: "Reads integer n with Scanner, prints 'invalid input!!' if n < 0, otherwise loops i from 0 to 100 adding i into sum and printing sum each step before the details banner.",
      questions: [
        {
          q: "1. What is printed first if the user enters a negative integer (for example, n = -5)?",
          options: ["0", "invalid input!!", "Sum up to -5"],
          answer: 1
        },
        {
          q: "2. When n is non-negative, what upper bound controls the for loop in this program?",
          options: ["i < n", "i <= n", "i <= 100"],
          answer: 2
        },
        {
          q: "3. Where is System.out.println(sum) placed inside the loop?",
          options: [
            "Inside the for loop, printing running totals on each iteration",
            "After the for loop finishes, printing only the final sum",
            "Inside the if (n < 0) block"
          ],
          answer: 0
        }
      ]
    }
  };

  function hidePanel() {
    infoPanel.classList.remove("visible");
    panelBody.innerHTML = "";
  }

  function renderQuizPanel(type) {
    const data = QUIZ_CONTENT[type];
    if (!data) return;

    panelTitle.textContent = data.title;
    panelBody.innerHTML = `<p class="summary-text">${data.summary}</p>`;

    data.questions.forEach((item) => {
      const card = document.createElement("div");
      card.className = "question-card";

      const qText = document.createElement("div");
      qText.className = "q-title";
      qText.textContent = item.q;
      card.appendChild(qText);

      item.options.forEach((optText, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "opt-btn";
        btn.textContent = optText;

        btn.addEventListener("click", () => {
          const allBtns = card.querySelectorAll(".opt-btn");
          allBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === item.answer) b.classList.add("correct");
            else if (i === optIdx) b.classList.add("wrong");
          });
        });

        card.appendChild(btn);
      });

      panelBody.appendChild(card);
    });

    infoPanel.classList.add("visible");
  }

  // TARGET 0: Atomic Habits Book -> 3D Graph + 3 Questions (Scan-triggered)
  targetBook.addEventListener("targetFound", () => {
    activeMode = "book";
    statusBar.textContent = "Detected: Atomic Habits (3D Graph + Quiz)";
    renderQuizPanel("book");
  });

  targetBook.addEventListener("targetLost", () => {
    if (activeMode === "book") {
      activeMode = null;
      statusBar.textContent = "Point camera at Atomic Habits, Car, or Program";
      hidePanel();
    }
  });

  // TARGET 1: Car -> 3D Car Model ONLY (Explicitly hides all questions)
  targetCar.addEventListener("targetFound", () => {
    activeMode = "car";
    statusBar.textContent = "Detected: Car (3D Model Only)";
    hidePanel();
  });

  targetCar.addEventListener("targetLost", () => {
    if (activeMode === "car") {
      activeMode = null;
      statusBar.textContent = "Point camera at Atomic Habits, Car, or Program";
    }
  });

  // TARGET 2: Java Program Sheet -> Summary + Quiz (No 3D Model)
  targetProgram.addEventListener("targetFound", () => {
    activeMode = "program";
    statusBar.textContent = "Detected: Java Program Sheet";
    renderQuizPanel("program");
  });

  targetProgram.addEventListener("targetLost", () => {
    if (activeMode === "program") {
      activeMode = null;
      statusBar.textContent = "Point camera at Atomic Habits, Car, or Program";
    }
  });

  // Side box fallback for Java Program Sheet
  programSideBtn.addEventListener("click", () => {
    activeMode = "program";
    statusBar.textContent = "Manual Mode: Java Program Quiz";
    renderQuizPanel("program");
  });

  closePanelBtn.addEventListener("click", () => {
    hidePanel();
  });
});