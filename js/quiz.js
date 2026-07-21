/*
 * Shared quiz rendering + grading helpers used by course.html and final-test.html.
 */

function renderQuizQuestions(questions, containerEl) {
  containerEl.innerHTML = "";
  questions.forEach((question, qIndex) => {
    const qDiv = document.createElement("div");
    qDiv.className = "quiz-question";
    qDiv.setAttribute("data-q-index", String(qIndex));

    const qText = document.createElement("p");
    qText.className = "q-text";
    qText.textContent = `${qIndex + 1}. ${question.q}`;
    qDiv.appendChild(qText);

    question.choices.forEach((choice, cIndex) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q${qIndex}`;
      input.value = String(cIndex);
      input.style.marginRight = "8px";
      label.appendChild(input);
      label.appendChild(document.createTextNode(choice));
      qDiv.appendChild(label);
    });

    containerEl.appendChild(qDiv);
  });
}

function quizAllAnswered(questions, containerEl) {
  return questions.every((_, qIndex) => {
    const qDiv = containerEl.querySelector(`[data-q-index="${qIndex}"]`);
    return !!qDiv.querySelector('input[type="radio"]:checked');
  });
}

function gradeQuiz(questions, containerEl) {
  let correct = 0;
  questions.forEach((question, qIndex) => {
    const qDiv = containerEl.querySelector(`[data-q-index="${qIndex}"]`);
    const selected = qDiv.querySelector('input[type="radio"]:checked');
    const selectedValue = selected ? parseInt(selected.value, 10) : null;
    const labels = qDiv.querySelectorAll("label");
    labels.forEach((label, cIndex) => {
      label.classList.remove("correct", "incorrect");
      const input = label.querySelector("input");
      input.disabled = true;
      if (cIndex === question.correct) {
        label.classList.add("correct");
      } else if (cIndex === selectedValue) {
        label.classList.add("incorrect");
      }
    });
    if (selectedValue === question.correct) correct++;
  });
  return { correct, total: questions.length };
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
