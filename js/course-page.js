/*
 * Course page: one block per lecture, each with the video and its quiz.
 *
 * Reads ?course=N from the URL. Lectures unlock one at a time; passing a quiz
 * unlocks the next block in place, without a page reload.
 */

const courseContent = document.querySelector("#course-content");

function getCourseIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("course");
}

function watchOnYouTubeUrl(video) {
  return "https://www.youtube.com/watch?v=" + video.youtubeId;
}

/*
 * The player, plus a direct YouTube link underneath.
 *
 * The embed uses the youtube-nocookie host and an explicit referrer policy:
 * YouTube rejects the embed with "Error 153" when it can't verify the
 * embedding page's origin, which is what happens if the referrer is stripped —
 * or if the page is opened straight off disk as file://, where there is no
 * origin to send at all. The link below the frame means a rejected embed never
 * blocks the lecture.
 */
function makeVideoIframe(video) {
  const wrap = document.createElement("div");
  wrap.className = "video-frame-wrap";
  const iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube-nocookie.com/embed/" + video.youtubeId +
    "?rel=0&modestbranding=1";
  iframe.title = video.title;
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; " +
    "gyroscope; picture-in-picture";
  iframe.allowFullscreen = true;
  wrap.appendChild(iframe);
  return wrap;
}

function makeVideoFallbackLink(video) {
  const note = document.createElement("p");
  note.className = "video-fallback";
  note.appendChild(document.createTextNode("Player not loading? "));
  const link = document.createElement("a");
  link.href = watchOnYouTubeUrl(video);
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Watch this lecture on YouTube ↗";
  note.appendChild(link);
  return note;
}

/* Builds one lecture block. `position` is the 1-based index within the course. */
function buildVideoBlock(course, video, position) {
  const complete = isVideoComplete(video.id);
  const unlocked = isVideoUnlocked(video.id);
  const previousVideo = course.videos[position - 2] || null;

  const block = document.createElement("section");
  block.id = "video-" + video.id;
  block.className = "video-block " +
    (complete ? "complete" : unlocked ? "current" : "locked");

  /* --- head --- */
  const head = document.createElement("div");
  head.className = "video-head";

  const headText = document.createElement("div");
  const index = document.createElement("span");
  index.className = "video-index";
  index.textContent = "LECTURE " + course.id + "." + position;
  headText.appendChild(index);
  const heading = document.createElement("h3");
  heading.textContent = video.title;
  headText.appendChild(heading);
  head.appendChild(headText);

  const badge = document.createElement("span");
  badge.className = "badge " + (complete ? "complete" : unlocked ? "unlocked" : "locked");
  badge.textContent = complete ? "Complete" : unlocked ? "Available" : "Locked";
  head.appendChild(badge);

  block.appendChild(head);

  /* --- body --- */
  const body = document.createElement("div");
  body.className = "video-body";

  if (!unlocked) {
    const locked = document.createElement("div");
    locked.className = "locked-message";
    const message = document.createElement("p");
    message.textContent = previousVideo
      ? "Pass the quiz for \"" + previousVideo.title + "\" to unlock this lecture."
      : "Finish the previous course to unlock this lecture.";
    locked.appendChild(message);
    body.appendChild(locked);
    block.appendChild(body);
    return block;
  }

  body.appendChild(makeVideoIframe(video));
  body.appendChild(makeVideoFallbackLink(video));

  if (!video.questions || !video.questions.length) {
    const note = document.createElement("div");
    note.className = "quiz-result info";
    note.textContent = "No quiz is available for this lecture yet.";
    body.appendChild(note);
    block.appendChild(body);
    return block;
  }

  const quizHeading = document.createElement("p");
  quizHeading.className = "quiz-heading";
  quizHeading.textContent = "Quiz · " + video.questions.length + " questions · pass at " +
    Math.round(QUIZ_PASS_THRESHOLD * 100) + "%";
  body.appendChild(quizHeading);

  /* Passed lectures collapse to a summary with an optional retake. */
  if (complete) {
    const result = getVideoResult(video.id);
    const summary = document.createElement("div");
    summary.className = "quiz-result pass";
    summary.textContent = "Passed — best score " + result.correct + " / " + result.total + ".";
    body.appendChild(summary);

    const row = document.createElement("div");
    row.className = "btn-row";
    const retake = document.createElement("button");
    retake.className = "btn ghost";
    retake.type = "button";
    retake.textContent = "Retake quiz";
    row.appendChild(retake);
    body.appendChild(row);

    const quizHost = document.createElement("div");
    body.appendChild(quizHost);

    retake.addEventListener("click", () => {
      retake.remove();
      summary.remove();
      mountQuiz(course, video, quizHost);
    });

    block.appendChild(body);
    return block;
  }

  const quizHost = document.createElement("div");
  body.appendChild(quizHost);
  mountQuiz(course, video, quizHost);

  block.appendChild(body);
  return block;
}

/* Renders the questions plus a submit button into `host`. */
function mountQuiz(course, video, host) {
  host.innerHTML = "";

  const questionsWrap = document.createElement("div");
  host.appendChild(questionsWrap);
  renderQuizQuestions(video.questions, questionsWrap);

  const error = document.createElement("p");
  error.className = "field-error";
  error.hidden = true;
  host.appendChild(error);

  const row = document.createElement("div");
  row.className = "btn-row";
  const submit = document.createElement("button");
  submit.className = "btn";
  submit.type = "button";
  submit.textContent = "Submit answers";
  row.appendChild(submit);
  host.appendChild(row);

  submit.addEventListener("click", () => {
    if (!quizAllAnswered(video.questions, questionsWrap)) {
      error.hidden = false;
      error.textContent = "Please answer every question before submitting.";
      return;
    }
    error.hidden = true;

    const graded = gradeQuiz(video.questions, questionsWrap, QUIZ_PASS_THRESHOLD);
    const outcome = markVideoComplete(video.id, graded.correct, graded.total);

    submit.remove();

    // A weak retake of an already-passed lecture never takes the pass away.
    const keptEarlierPass = !outcome.passed && isVideoComplete(video.id);

    const result = document.createElement("div");
    result.className = "quiz-result " +
      (outcome.passed ? "pass" : keptEarlierPass ? "info" : "fail");
    result.setAttribute("role", "status");
    if (outcome.passed) {
      result.textContent = "Passed — " + graded.correct + " / " + graded.total +
        " correct. The next lecture is now unlocked.";
    } else if (keptEarlierPass) {
      result.textContent = "This attempt: " + graded.correct + " / " + graded.total +
        " correct — below the pass mark, but your earlier pass still stands. " +
        "The ones you missed this time stay unmarked.";
    } else {
      result.textContent = "Not passed — " + graded.correct + " / " + graded.total +
        " correct. You need " + Math.ceil(QUIZ_PASS_THRESHOLD * graded.total) +
        " to pass. Your wrong answers are marked in red; the right answers stay " +
        "hidden until you pass, so rewatch and try again.";
    }
    host.insertBefore(result, questionsWrap);

    const retry = document.createElement("button");
    retry.className = "btn" + (outcome.passed ? " ghost" : "");
    retry.type = "button";
    retry.textContent = outcome.passed ? "Retake quiz" : "Try again";
    row.appendChild(retry);
    retry.addEventListener("click", () => mountQuiz(course, video, host));

    if (outcome.passed) {
      markBlockComplete(host);
      unlockNextBlock(course, video);

      //  Passing the last quiz in a course moves you on to the next course or
      //  the final test — never back to the home page, which is a dead end
      //  when there's still more of the program to do.
      const step = getNextStep(course, video);
      if (step) {
        const next = document.createElement("a");
        next.className = "btn";
        next.href = step.href;
        next.textContent = step.label;
        row.insertBefore(next, retry);
      } else {
        row.insertBefore(makeHomeLink("Home"), retry);
      }
      refreshCourseSummary(course);
    }

    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* Flips the head of the block containing `host` over to its complete state. */
function markBlockComplete(host) {
  const block = host.closest(".video-block");
  if (!block) return;
  block.classList.remove("locked", "current");
  block.classList.add("complete");
  const badge = block.querySelector(".video-head .badge");
  if (badge) {
    badge.className = "badge complete";
    badge.textContent = "Complete";
  }
}

/* Swaps the block that just became available for its unlocked version. */
function unlockNextBlock(course, video) {
  const positionInCourse = course.videos.indexOf(video);
  const nextInCourse = course.videos[positionInCourse + 1];
  if (!nextInCourse) return;
  const existing = document.querySelector("#video-" + nextInCourse.id);
  if (!existing) return;
  existing.replaceWith(buildVideoBlock(course, nextInCourse, positionInCourse + 2));
}

/* Keeps the header count and bar in step after a pass. */
function refreshCourseSummary(course) {
  const bar = document.querySelector("#course-progress-bar");
  const count = document.querySelector("#course-progress-count");
  if (!bar || !count) return;
  const done = countCourseComplete(course);
  bar.value = done;
  count.textContent = done + " / " + course.videos.length + " lectures complete";

  const footer = document.querySelector("#course-footer");
  if (footer) footer.replaceWith(buildCourseFooter(course));
}

/*
 * Where "continue" points after `video` — or after the course as a whole, when
 * `video` is null. Returns null when there's genuinely nothing further to do
 * yet, which is what makes the home button show up instead of a continue.
 */
function getNextStep(course, video) {
  if (video) {
    const nextInCourse = course.videos[course.videos.indexOf(video) + 1];
    if (nextInCourse) {
      return { href: "#video-" + nextInCourse.id, label: "Next lecture →" };
    }
  } else if (!isCourseComplete(course)) {
    return null;
  }

  const nextCourse = COURSES[COURSES.indexOf(course) + 1];
  if (nextCourse && !isCourseLocked(nextCourse)) {
    return {
      href: "course.html?course=" + encodeURIComponent(nextCourse.id),
      label: "Next course →",
      heading: "Course " + nextCourse.id + ": " + nextCourse.title,
      meta: "You've finished this course — the next one is unlocked."
    };
  }

  if (isFinalTestUnlocked()) {
    return {
      href: "final-test.html",
      label: "Go to the Final Test →",
      heading: "All five courses complete",
      meta: "The final test is unlocked. Pass it to earn your certificate."
    };
  }

  return null;
}

/*
 * Bottom of the course page: the continue card when there's somewhere to go,
 * and a home button underneath either way — so there's always a way back to
 * the course list without reaching for the breadcrumb.
 */
function buildCourseFooter(course) {
  const wrap = document.createElement("div");
  wrap.id = "course-footer";

  const step = getNextStep(course, null);

  if (step) {
    const card = document.createElement("a");
    card.className = "card wide-card";
    card.href = step.href;

    const text = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = step.heading;
    text.appendChild(h3);
    const metaEl = document.createElement("div");
    metaEl.className = "meta";
    metaEl.textContent = step.meta;
    text.appendChild(metaEl);
    card.appendChild(text);

    const action = document.createElement("div");
    const label = document.createElement("span");
    label.className = "btn secondary";
    label.textContent = step.label;
    action.appendChild(label);
    card.appendChild(action);

    wrap.appendChild(card);
  }

  const end = document.createElement("div");
  end.className = "page-end";
  end.appendChild(makeHomeLink("Home", step ? "ghost" : "secondary"));
  wrap.appendChild(end);

  return wrap;
}

/* ----------------------------------------------------------------- render --- */

function renderCourse() {
  const course = getCourseById(getCourseIdFromUrl());

  if (!course) {
    const missing = document.createElement("div");
    missing.className = "locked-message";
    const message = document.createElement("p");
    message.textContent = "That course couldn't be found.";
    missing.appendChild(message);
    missing.appendChild(makeHomeLink("Home", "secondary"));
    courseContent.appendChild(missing);
    return;
  }

  document.title = "Course " + course.id + ": " + course.title +
    " — HOPe Reconstruction Learning Program";

  if (isCourseLocked(course)) {
    const locked = document.createElement("div");
    locked.className = "locked-message";
    const message = document.createElement("p");
    message.textContent = "Course " + course.id + " is still locked. " +
      "Finish the courses before it to unlock these lectures.";
    locked.appendChild(message);
    locked.appendChild(makeHomeLink("Home", "secondary"));
    courseContent.appendChild(locked);
    return;
  }

  const pageHead = document.createElement("div");
  pageHead.className = "page-head";

  const eyebrow = document.createElement("div");
  eyebrow.className = "course-eyebrow";
  eyebrow.textContent = "Course " + course.id;
  pageHead.appendChild(eyebrow);

  const title = document.createElement("h1");
  title.textContent = course.title;
  title.style.marginTop = "0";
  pageHead.appendChild(title);

  courseContent.appendChild(pageHead);

  const done = countCourseComplete(course);
  const row = document.createElement("div");
  row.className = "progress-row";
  const bar = document.createElement("progress");
  bar.id = "course-progress-bar";
  bar.max = course.videos.length;
  bar.value = done;
  row.appendChild(bar);
  const count = document.createElement("span");
  count.id = "course-progress-count";
  count.className = "progress-count";
  count.textContent = done + " / " + course.videos.length + " lectures complete";
  row.appendChild(count);
  courseContent.appendChild(row);

  course.videos.forEach((video, i) => {
    courseContent.appendChild(buildVideoBlock(course, video, i + 1));
  });

  courseContent.appendChild(buildCourseFooter(course));

  // Honour a #video-x deep link now that the blocks exist.
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) target.scrollIntoView({ block: "start" });
  }
}

renderCourse();
