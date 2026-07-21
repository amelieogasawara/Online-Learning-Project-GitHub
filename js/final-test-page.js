(function () {
  const container = document.getElementById("final-test-content");

  if (!allCoursesComplete(COURSES)) {
    container.innerHTML = `<div class="locked-message">The final test unlocks once you've completed all 5 courses.<br><br><a class="btn secondary" href="index.html">Return to all courses</a></div>`;
    return;
  }

  const pool = collectReadyQuestions(COURSES);

  if (pool.length === 0) {
    container.innerHTML = `<div class="locked-message">No quiz content has been finalized yet, so the final test isn't ready. Check back once course quiz content has been added.<br><br><a class="btn secondary" href="index.html">Return to all courses</a></div>`;
    return;
  }

  let questions = shuffleArray(pool).slice(0, Math.min(FINAL_TEST_LENGTH, pool.length));
  let quizContainer, resultDiv, submitBtn;

  function renderTest() {
    container.innerHTML = "";

    if (pool.length < FINAL_TEST_LENGTH) {
      const note = document.createElement("div");
      note.className = "notice";
      note.textContent = `This test currently draws from ${pool.length} finalized question${pool.length === 1 ? "" : "s"} (more will be added as remaining lecture quizzes are finalized).`;
      container.appendChild(note);
    }

    const prev = getFinalTestResult();
    resultDiv = document.createElement("div");
    if (prev) {
      resultDiv.className = "quiz-result " + (prev.passed ? "pass" : "fail");
      resultDiv.textContent = prev.passed
        ? `You already passed the final test — ${prev.score}/${prev.total} correct.`
        : `Last attempt: ${prev.score}/${prev.total} correct — try again below.`;
      container.appendChild(resultDiv);

      if (prev.passed) {
        const certLink = document.createElement("a");
        certLink.className = "btn";
        certLink.href = "certificate.html";
        certLink.textContent = "Get Your Certificate";
        certLink.style.marginBottom = "20px";
        certLink.style.display = "inline-block";
        container.appendChild(certLink);
      }
    }

    quizContainer = document.createElement("div");
    container.appendChild(quizContainer);
    renderQuizQuestions(questions, quizContainer);

    submitBtn = document.createElement("button");
    submitBtn.className = "btn";
    submitBtn.textContent = "Submit Final Test";
    container.appendChild(submitBtn);

    submitBtn.addEventListener("click", () => {
      if (!quizAllAnswered(questions, quizContainer)) {
        alert("Please answer every question before submitting.");
        return;
      }
      const { correct, total } = gradeQuiz(questions, quizContainer);
      const passed = correct / total >= FINAL_TEST_PASS_THRESHOLD;
      setFinalTestResult({ passed, score: correct, total, date: new Date().toISOString() });

      const outcome = document.createElement("div");
      outcome.className = "quiz-result " + (passed ? "pass" : "fail");
      outcome.textContent = passed
        ? `Passed — ${correct}/${total} correct! You can now generate your certificate.`
        : `${correct}/${total} correct — need ${Math.ceil(total * FINAL_TEST_PASS_THRESHOLD)}/${total} to pass. Review the highlighted answers, then try again.`;
      container.insertBefore(outcome, quizContainer);

      submitBtn.textContent = passed ? "Retake Final Test" : "Try Again";
      submitBtn.onclick = () => {
        questions = shuffleArray(pool).slice(0, Math.min(FINAL_TEST_LENGTH, pool.length));
        renderTest();
      };

      if (passed) {
        const certLink = document.createElement("a");
        certLink.className = "btn";
        certLink.href = "certificate.html";
        certLink.textContent = "Get Your Certificate";
        certLink.style.marginTop = "12px";
        certLink.style.display = "inline-block";
        container.insertBefore(certLink, quizContainer);
      }
    });
  }

  renderTest();
})();
