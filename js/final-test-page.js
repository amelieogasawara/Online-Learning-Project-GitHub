/*
 * Final test page: a shuffled sample of questions drawn from every "ready"
 * lecture across all five courses. Unlocks once all courses are complete.
 */

const finalTestContent = document.querySelector("#final-test-content");

function buildLockedNotice() {
  const counts = getTotalCounts();
  const locked = document.createElement("div");
  locked.className = "locked-message";

  const message = document.createElement("p");
  message.textContent = "The final test unlocks once all five courses are complete. " +
    "You've finished " + counts.done + " of " + counts.total + " lectures so far.";
  locked.appendChild(message);

  const remaining = COURSES.filter((course) => !isCourseComplete(course));
  if (remaining.length) {
    const next = document.createElement("p");
    next.textContent = "Still to do: " +
      remaining.map((course) => "Course " + course.id).join(", ") + ".";
    locked.appendChild(next);
  }

  locked.appendChild(makeHomeLink("Home", "secondary"));
  return locked;
}

function buildIntro() {
  const intro = document.createElement("p");
  intro.className = "meta";
  intro.textContent = FINAL_TEST_LENGTH + " questions sampled at random from all five " +
    "courses. You need " + Math.round(FINAL_TEST_PASS_THRESHOLD * 100) +
    "% to pass. You can retake it as many times as you like — a new set of " +
    "questions is drawn each attempt.";
  return intro;
}

function pickQuestions() {
  const pool = collectReadyQuestions(COURSES);
  return shuffleArray(pool).slice(0, Math.min(FINAL_TEST_LENGTH, pool.length));
}

function renderTest() {
  finalTestContent.innerHTML = "";

  const progress = loadProgress();
  const alreadyPassed = isFinalTestPassed(progress);

  if (alreadyPassed) {
    const banner = document.createElement("div");
    banner.className = "quiz-result pass";
    banner.textContent = "You've already passed the final test — best score " +
      progress.finalTest.correct + " / " + progress.finalTest.total + ".";
    finalTestContent.appendChild(banner);

    const row = document.createElement("div");
    row.className = "btn-row";
    const certLink = document.createElement("a");
    certLink.className = "btn";
    certLink.href = "certificate.html";
    certLink.textContent = "Get my certificate →";
    row.appendChild(certLink);

    const again = document.createElement("button");
    again.className = "btn ghost";
    again.type = "button";
    again.textContent = "Take it again";
    row.appendChild(again);
    finalTestContent.appendChild(row);

    again.addEventListener("click", () => {
      row.remove();
      banner.remove();
      mountFinalTest();
    });
    return;
  }

  finalTestContent.appendChild(buildIntro());
  mountFinalTest();
}

function mountFinalTest() {
  const questions = pickQuestions();

  const host = document.createElement("div");
  finalTestContent.appendChild(host);

  const questionsWrap = document.createElement("div");
  host.appendChild(questionsWrap);
  renderQuizQuestions(questions, questionsWrap);

  const error = document.createElement("p");
  error.className = "field-error";
  error.hidden = true;
  host.appendChild(error);

  const row = document.createElement("div");
  row.className = "btn-row";
  const submit = document.createElement("button");
  submit.className = "btn";
  submit.type = "button";
  submit.textContent = "Submit final test";
  row.appendChild(submit);
  host.appendChild(row);

  submit.addEventListener("click", () => {
    if (!quizAllAnswered(questions, questionsWrap)) {
      error.hidden = false;
      error.textContent = "Please answer every question before submitting.";
      return;
    }
    error.hidden = true;

    const graded = gradeQuiz(questions, questionsWrap, FINAL_TEST_PASS_THRESHOLD);
    const outcome = recordFinalTestResult(graded.correct, graded.total);

    submit.remove();

    const result = document.createElement("div");
    result.className = "quiz-result " + (outcome.passed ? "pass" : "fail");
    result.setAttribute("role", "status");
    result.textContent = outcome.passed
      ? "Passed — " + graded.correct + " / " + graded.total + " correct. " +
        "Your certificate is now available."
      : "Not passed — " + graded.correct + " / " + graded.total + " correct. " +
        "You need " + Math.ceil(FINAL_TEST_PASS_THRESHOLD * graded.total) +
        " to pass. Your wrong answers are marked in red; the right answers stay " +
        "hidden until you pass. Try again with a new set of questions.";
    host.insertBefore(result, questionsWrap);

    if (outcome.passed) {
      const certLink = document.createElement("a");
      certLink.className = "btn";
      certLink.href = "certificate.html";
      certLink.textContent = "Get my certificate →";
      row.appendChild(certLink);
    }

    const again = document.createElement("button");
    again.className = "btn" + (outcome.passed ? " ghost" : "");
    again.type = "button";
    again.textContent = outcome.passed ? "Take it again" : "Try again";
    row.appendChild(again);
    again.addEventListener("click", () => {
      host.remove();
      mountFinalTest();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

if (!isFinalTestUnlocked()) {
  finalTestContent.appendChild(buildLockedNotice());
} else {
  renderTest();
}
