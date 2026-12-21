/*
 * Home page: the course grid, the overall progress bar, and the
 * final-test / certificate card.
 *
 * Every course tile is a single button — the whole box is clickable, not just
 * a "Start" link inside it. Unlocked tiles render as <a> so they behave like
 * real links (middle-click, open in new tab, keyboard focus). Locked tiles
 * render as an inert <div> so there's nothing to click or tab into.
 */

const courseGrid = document.querySelector("#course-grid");
const progress = loadProgress();

COURSES.forEach((course, courseIndex) => {
  const status = findCourseProgress(course, progress);
  const locked = status === "locked";
  const done = countCourseComplete(course, progress);
  const total = course.videos.length;

  // Unlocked -> real link; locked -> inert box.
  const card = document.createElement(locked ? "div" : "a");
  card.className = "card course-card" + (locked ? " locked" : "");

  if (locked) {
    card.setAttribute("aria-disabled", "true");
  } else {
    const nextVideo = getNextVideoInCourse(course, progress);
    const target = "course.html?course=" + encodeURIComponent(course.id) +
      (nextVideo ? "#video-" + nextVideo.id : "");
    card.setAttribute("href", target);
  }

  const progressStatus = document.createElement("div");
  progressStatus.className = "progress-status " + status;
  progressStatus.textContent = STATUS_LABELS[status];
  card.appendChild(progressStatus);

  const eyebrow = document.createElement("div");
  eyebrow.className = "course-eyebrow";
  eyebrow.textContent = "Course " + course.id;
  card.appendChild(eyebrow);

  const courseTitle = document.createElement("h3");
  courseTitle.textContent = course.title;
  card.appendChild(courseTitle);

  const progressMarker = document.createElement("div");
  progressMarker.className = "meta";
  progressMarker.textContent = total + (total === 1 ? " lecture" : " lectures") +
    " · " + done + " of " + total + " complete";
  card.appendChild(progressMarker);

  const progressBar = document.createElement("progress");
  progressBar.className = "progress-bar";
  progressBar.max = total;
  progressBar.value = done;
  card.appendChild(progressBar);

  const foot = document.createElement("div");
  foot.className = "card-foot";
  if (locked) {
    const previous = COURSES[courseIndex - 1];
    foot.textContent = previous
      ? "Finish Course " + previous.id + " to unlock"
      : "Locked";
  } else {
    const label =
      status === "complete" ? "Review course" :
      status === "in-progress" ? "Continue course" : "Start course";
    foot.appendChild(document.createTextNode(label));
    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.textContent = "→";
    foot.appendChild(arrow);
  }
  card.appendChild(foot);

  courseGrid.appendChild(card);
});

/* --------------------------------------------------------- total progress --- */

const counts = getTotalCounts(progress);
const totalProgressBar = document.querySelector("#total-progress-bar");
totalProgressBar.max = counts.total;
totalProgressBar.value = counts.done;
totalProgressBar.setAttribute(
  "aria-label",
  counts.done + " of " + counts.total + " lectures complete"
);

document.querySelector("#total-progress-count").textContent =
  counts.done + " / " + counts.total + " lectures" +
  " (" + Math.round(findTotalProgress(progress) * 100) + "%)";

/* ------------------------------------------------------ final test card --- */

const finalCardHost = document.querySelector("#final-test-card");
const finalUnlocked = isFinalTestUnlocked(progress);
const finalPassed = isFinalTestPassed(progress);

const finalCard = document.createElement(finalUnlocked ? "a" : "div");
finalCard.className = "card wide-card" + (finalUnlocked ? "" : " locked");
if (finalUnlocked) {
  finalCard.setAttribute("href", finalPassed ? "certificate.html" : "final-test.html");
} else {
  finalCard.setAttribute("aria-disabled", "true");
}

const finalText = document.createElement("div");

const finalHeading = document.createElement("h3");
finalHeading.textContent = "Final Test & Certificate";
finalText.appendChild(finalHeading);

const finalMeta = document.createElement("div");
finalMeta.className = "meta";
if (finalPassed) {
  const best = progress.finalTest;
  finalMeta.textContent = "Passed with " + best.correct + " / " + best.total +
    ". Your certificate is ready.";
} else if (finalUnlocked) {
  finalMeta.textContent = FINAL_TEST_LENGTH + " questions drawn from all five courses. " +
    "Pass with " + Math.round(FINAL_TEST_PASS_THRESHOLD * 100) + "% or more.";
} else {
  finalMeta.textContent = "Unlocks once all 5 courses are complete (" +
    counts.done + " / " + counts.total + " lectures done).";
}
finalText.appendChild(finalMeta);
finalCard.appendChild(finalText);

const finalAction = document.createElement("div");
const finalActionLabel = document.createElement("span");
finalActionLabel.className = "btn" + (finalPassed ? "" : " secondary");
if (!finalUnlocked) finalActionLabel.setAttribute("aria-disabled", "true");
finalActionLabel.textContent = finalPassed
  ? "View certificate →"
  : finalUnlocked ? "Go to Final Test →" : "Locked";
finalAction.appendChild(finalActionLabel);
finalCard.appendChild(finalAction);

finalCardHost.appendChild(finalCard);
