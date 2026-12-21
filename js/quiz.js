/*
 * Shared quiz rendering + grading helpers used by course.html and final-test.html.
 */

/*
 * Each call gets its own radio-group prefix. The course page mounts several
 * quizzes on one page (the current lecture plus any retakes), so plain "q0"
 * names would make separate quizzes fight over the same radio group.
 */
let quizGroupCounter = 0;

function renderQuizQuestions(questions, containerEl) {
  containerEl.innerHTML = "";
  const groupPrefix = "quiz" + (++quizGroupCounter);

  questions.forEach((question, qIndex) => {
    const qDiv = document.createElement("div");
    qDiv.className = "quiz-question";
    qDiv.setAttribute("data-q-index", String(qIndex));
    qDiv.setAttribute("role", "radiogroup");
    qDiv.setAttribute("aria-label", `Question ${qIndex + 1}: ${question.q}`);

    const qText = document.createElement("p");
    qText.className = "q-text";
    qText.textContent = `${qIndex + 1}. ${question.q}`;
    qDiv.appendChild(qText);

    question.choices.forEach((choice, cIndex) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `${groupPrefix}-q${qIndex}`;
      input.value = String(cIndex);
      label.appendChild(input);
      const text = document.createElement("span");
      text.textContent = choice;
      label.appendChild(text);
      qDiv.appendChild(label);
    });

    containerEl.appendChild(qDiv);
  });
}

function quizAllAnswered(questions, containerEl) {
  return questions.every((_, qIndex) => {
    const qDiv = containerEl.querySelector(`[data-q-index="${qIndex}"]`);
    return !!(qDiv && qDiv.querySelector('input[type="radio"]:checked'));
  });
}

/*
 * Grades the quiz and marks up the options.
 *
 * A right answer is only ever revealed in green when the learner earned it —
 * either they picked it, or they passed the quiz overall. Fail the quiz and the
 * questions you got wrong stay unmarked, so a wrong attempt isn't a free
 * answer key. Red only ever appears on a wrong answer the learner picked.
 *
 * `passThreshold` is the fraction needed to pass (omit it to reveal everything).
 */
function gradeQuiz(questions, containerEl, passThreshold) {
  // First pass: read the answers and score them, before marking anything up —
  // whether the correct answers get revealed depends on the overall result.
  const selections = questions.map((question, qIndex) => {
    const qDiv = containerEl.querySelector(`[data-q-index="${qIndex}"]`);
    const selected = qDiv.querySelector('input[type="radio"]:checked');
    return selected ? parseInt(selected.value, 10) : null;
  });

  const correct = selections.filter(
    (selectedValue, qIndex) => selectedValue === questions[qIndex].correct
  ).length;

  const passed = passThreshold == null
    ? true
    : questions.length > 0 && correct / questions.length >= passThreshold;

  // Second pass: mark up the options.
  questions.forEach((question, qIndex) => {
    const qDiv = containerEl.querySelector(`[data-q-index="${qIndex}"]`);
    const selectedValue = selections[qIndex];
    const gotItRight = selectedValue === question.correct;

    // Marks the question as graded so the CSS drops its hover / selected
    // styling and lets the green / red verdict show through.
    qDiv.classList.add("graded");

    qDiv.querySelectorAll("label").forEach((label, cIndex) => {
      label.classList.remove("correct", "incorrect");
      const input = label.querySelector("input");
      input.disabled = true;

      if (cIndex === question.correct && (gotItRight || passed)) {
        label.classList.add("correct");
      } else if (cIndex === selectedValue && !gotItRight) {
        label.classList.add("incorrect");
      }
    });
  });

  return { correct, total: questions.length, passed };
}

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function collectReadyQuestions(courses) {
  const pool = [];
  courses.forEach((course) => {
    course.videos.forEach((video) => {
      if (video.status === "ready") {
        video.questions.forEach((q) => pool.push({ ...q, sourceVideo: video.id }));
      }
    });
  });
  return pool;
}
