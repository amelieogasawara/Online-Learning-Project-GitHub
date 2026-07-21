(function () {
  const params = new URLSearchParams(window.location.search);
  const courseId = parseInt(params.get("c"), 10);
  const courseIndex = COURSES.findIndex((c) => c.id === courseId);
  const container = document.getElementById("course-content");

  if (courseIndex === -1) {
    container.innerHTML = `<div class="locked-message">Course not found. <a href="index.html">Return to all courses</a>.</div>`;
    return;
  }

  const course = COURSES[courseIndex];

  if (!isCourseUnlocked(courseIndex, COURSES)) {
    container.innerHTML = `<div class="locked-message">Course ${course.id} is locked. Complete the previous course first. <br><br><a class="btn secondary" href="index.html">Return to all courses</a></div>`;
    return;
  }

  function firstIncompleteIndex() {
    return course.videos.findIndex((v) => !isVideoComplete(v.id));
  }

  function render() {
    const incompleteIndex = firstIncompleteIndex();
    let html = `<h1>Course ${course.id}: ${course.title}</h1>`;

    if (incompleteIndex === -1) {
      html += `<div class="quiz-result pass">You've completed every lecture in this course.</div>`;
    }

    container.innerHTML = html;

    course.videos.forEach((video, vIndex) => {
      const isUnlocked = vIndex <= (incompleteIndex === -1 ? course.videos.length : incompleteIndex);
      const isComplete = isVideoComplete(video.id);
      const block = document.createElement("div");
      block.className = "video-block" + (isUnlocked ? "" : " locked");

      const badge = isComplete
        ? '<span class="badge complete">Complete</span>'
        : isUnlocked
        ? '<span class="badge unlocked">In Progress</span>'
        : '<span class="badge locked">Locked</span>';

      const head = document.createElement("div");
      head.className = "video-head";
      head.innerHTML = `<h3>${video.id}. ${video.title}</h3>${badge}`;
      block.appendChild(head);

      if (isUnlocked) {
        const body = document.createElement("div");
        body.className = "video-body";

        const frameWrap = document.createElement("div");
        frameWrap.className = "video-frame-wrap";
        frameWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${video.youtubeId}" title="${video.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        body.appendChild(frameWrap);

        if (video.status === "ready") {
          renderReadyQuiz(video, body, isComplete);
        } else {
          renderPendingQuiz(video, body, isComplete);
        }

        block.appendChild(body);
      }

      container.appendChild(block);
    });

    if (incompleteIndex === -1) {
      const nextBtn = document.createElement("a");
      nextBtn.className = "btn";
      const nextCourse = COURSES[courseIndex + 1];
      if (nextCourse) {
        nextBtn.href = `course.html?c=${nextCourse.id}`;
        nextBtn.textContent = `Continue to Course ${nextCourse.id}`;
      } else {
        nextBtn.href = "final-test.html";
        nextBtn.textContent = "All courses complete — go to Final Test";
      }
      container.appendChild(nextBtn);
    }
  }

  function renderReadyQuiz(video, body, alreadyComplete) {
    const prevResult = getVideoResult(video.id);

    const resultDiv = document.createElement("div");
    if (alreadyComplete && prevResult) {
      resultDiv.className = "quiz-result pass";
      resultDiv.textContent = `Passed — ${prevResult.score}/${prevResult.total} correct.`;
      body.appendChild(resultDiv);
    }

    const quizContainer = document.createElement("div");
    body.appendChild(quizContainer);
    renderQuizQuestions(video.questions, quizContainer);

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn";
    submitBtn.textContent = alreadyComplete ? "Retake Quiz" : "Submit Quiz";
    body.appendChild(submitBtn);

    submitBtn.addEventListener("click", () => {
      if (!quizAllAnswered(video.questions, quizContainer)) {
        alert("Please answer every question before submitting.");
        return;
      }
      const { correct, total } = gradeQuiz(video.questions, quizContainer);
      const passed = correct / total >= QUIZ_PASS_THRESHOLD;
      setVideoResult(video.id, { passed, score: correct, total });

      resultDiv.className = "quiz-result " + (passed ? "pass" : "fail");
      resultDiv.textContent = passed
        ? `Passed — ${correct}/${total} correct.`
        : `${correct}/${total} correct — need ${Math.ceil(total * QUIZ_PASS_THRESHOLD)}/${total} to pass. Review the highlighted answers below, then try again.`;
      body.insertBefore(resultDiv, quizContainer);

      // Leave the graded (colored) answers visible. Only re-render the
      // page — which unlocks the next lecture and rebuilds this quiz in a
      // fresh, un-graded state — once the learner explicitly continues.
      submitBtn.textContent = passed ? "Continue" : "Try Again";
      submitBtn.onclick = () => render();
    });
  }

  function renderPendingQuiz(video, body, alreadyComplete) {
    const note = document.createElement("div");
    note.className = "notice";
    note.style.margin = "0 0 12px";
    note.textContent = "Quiz content for this lecture is still being written. Watch the video, then continue for now — this quiz will be added soon.";
    body.appendChild(note);

    const btn = document.createElement("button");
    btn.className = "btn secondary";
    btn.textContent = alreadyComplete ? "Marked as watched" : "Continue (quiz pending)";
    btn.disabled = alreadyComplete;
    btn.addEventListener("click", () => {
      setVideoResult(video.id, { passed: true, score: null, total: null, pending: true });
      render();
    });
    body.appendChild(btn);
  }

  render();
})();
