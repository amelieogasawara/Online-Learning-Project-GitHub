/*
 * Progress tracking for the HOPe companion site.
 *
 * Everything is kept in localStorage under a single key, so progress survives
 * reloads but never leaves the learner's own browser.
 *
 * Unlock rules:
 *   - Lectures unlock in order across the whole program. A lecture is unlocked
 *     once every lecture before it has a passing quiz score.
 *   - A course is locked while its first lecture is locked.
 *   - The final test unlocks once all 5 courses are complete.
 *   - The certificate unlocks once the final test is passed.
 */

const PROGRESS_KEY = "hope-companion-progress-v1";

const EMPTY_PROGRESS = {
  videos: {},     // videoId -> { correct, total, passed, completedAt }
  finalTest: null, // { correct, total, passed, attempts, passedAt }
  name: ""
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { ...EMPTY_PROGRESS, videos: {} };
    const parsed = JSON.parse(raw);
    return {
      videos: parsed && parsed.videos ? parsed.videos : {},
      finalTest: parsed ? parsed.finalTest || null : null,
      name: parsed && typeof parsed.name === "string" ? parsed.name : ""
    };
  } catch (err) {
    // Corrupt or unavailable storage (e.g. private mode) — start clean.
    return { ...EMPTY_PROGRESS, videos: {} };
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (err) {
    /* storage full or blocked — progress just won't persist this session */
  }
}

function resetProgress() {
  try {
    localStorage.removeItem(PROGRESS_KEY);
  } catch (err) {
    /* nothing to do */
  }
}

/* ------------------------------------------------------------- lookups --- */

/* Flat, ordered list of every lecture in the program. */
function getAllVideos() {
  const list = [];
  COURSES.forEach((course) => {
    course.videos.forEach((video) => {
      list.push({ course, video });
    });
  });
  return list;
}

function getCourseById(courseId) {
  return COURSES.find((course) => String(course.id) === String(courseId)) || null;
}

function getVideoById(videoId) {
  const match = getAllVideos().find((entry) => entry.video.id === videoId);
  return match ? match.video : null;
}

function getVideoResult(videoId, progress) {
  const p = progress || loadProgress();
  return p.videos[videoId] || null;
}

/* ------------------------------------------------------- video progress --- */

function isVideoComplete(videoId, progress) {
  const result = getVideoResult(videoId, progress);
  return !!(result && result.passed);
}

/* A lecture is unlocked once every lecture ahead of it in the program passes. */
function isVideoUnlocked(videoId, progress) {
  const p = progress || loadProgress();
  const all = getAllVideos();
  const index = all.findIndex((entry) => entry.video.id === videoId);
  if (index === -1) return false;
  for (let i = 0; i < index; i++) {
    if (!isVideoComplete(all[i].video.id, p)) return false;
  }
  return true;
}

function markVideoComplete(videoId, correct, total) {
  const progress = loadProgress();
  const passed = total > 0 && correct / total >= QUIZ_PASS_THRESHOLD;
  const previous = progress.videos[videoId];

  // Keep the best attempt so a weaker retake can't lock a lecture back up.
  const keepPrevious = previous && previous.correct >= correct;
  progress.videos[videoId] = {
    correct: keepPrevious ? previous.correct : correct,
    total: total,
    passed: passed || !!(previous && previous.passed),
    completedAt: passed && previous && previous.passed
      ? previous.completedAt
      : new Date().toISOString()
  };
  saveProgress(progress);
  return { passed, correct, total };
}

/* ------------------------------------------------------ course progress --- */

function countCourseComplete(course, progress) {
  const p = progress || loadProgress();
  return course.videos.filter((video) => isVideoComplete(video.id, p)).length;
}

function isCourseComplete(course, progress) {
  return countCourseComplete(course, progress) === course.videos.length;
}

function isCourseLocked(course, progress) {
  if (!course.videos.length) return true;
  return !isVideoUnlocked(course.videos[0].id, progress);
}

/* "locked" | "not-started" | "in-progress" | "complete" */
function findCourseProgress(course, progress) {
  const p = progress || loadProgress();
  if (isCourseLocked(course, p)) return "locked";
  const done = countCourseComplete(course, p);
  if (done === course.videos.length) return "complete";
  if (done > 0) return "in-progress";
  return "not-started";
}

const STATUS_LABELS = {
  locked: "Locked",
  "not-started": "Not started",
  "in-progress": "In progress",
  complete: "Complete"
};

/* First lecture in the course the learner still needs to pass. */
function getNextVideoInCourse(course, progress) {
  const p = progress || loadProgress();
  return course.videos.find((video) => !isVideoComplete(video.id, p)) || null;
}

/* ------------------------------------------------------- total progress --- */

/* Fraction (0-1) of all lectures passed. */
function findTotalProgress(progress) {
  const p = progress || loadProgress();
  const all = getAllVideos();
  if (!all.length) return 0;
  const done = all.filter((entry) => isVideoComplete(entry.video.id, p)).length;
  return done / all.length;
}

function getTotalCounts(progress) {
  const p = progress || loadProgress();
  const all = getAllVideos();
  return {
    done: all.filter((entry) => isVideoComplete(entry.video.id, p)).length,
    total: all.length
  };
}

/* ----------------------------------------------- final test + certificate --- */

function isFinalTestUnlocked(progress) {
  const p = progress || loadProgress();
  return COURSES.every((course) => isCourseComplete(course, p));
}

function isFinalTestPassed(progress) {
  const p = progress || loadProgress();
  return !!(p.finalTest && p.finalTest.passed);
}

function recordFinalTestResult(correct, total) {
  const progress = loadProgress();
  const passed = total > 0 && correct / total >= FINAL_TEST_PASS_THRESHOLD;
  const previous = progress.finalTest;

  progress.finalTest = {
    correct: previous && previous.correct > correct ? previous.correct : correct,
    total: total,
    passed: passed || !!(previous && previous.passed),
    attempts: (previous && previous.attempts ? previous.attempts : 0) + 1,
    passedAt: previous && previous.passedAt
      ? previous.passedAt
      : (passed ? new Date().toISOString() : null)
  };
  saveProgress(progress);
  return { passed, correct, total };
}

function isCertificateUnlocked(progress) {
  return isFinalTestPassed(progress);
}

function getLearnerName(progress) {
  const p = progress || loadProgress();
  return p.name || "";
}

function setLearnerName(name) {
  const progress = loadProgress();
  progress.name = String(name || "").trim();
  saveProgress(progress);
}

/* ------------------------------------------------------------- shared UI --- */

const HOME_ICON_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" ' +
  'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
  'stroke-linejoin="round">' +
  '<path d="M3 10.6 12 3.2l9 7.4"/>' +
  '<path d="M5.5 9.4V20.8h13V9.4"/>' +
  '<path d="M9.7 20.8v-6.3h4.6v6.3"/>' +
  '</svg>';

/* Link back to the course list, with a house icon. */
function makeHomeLink(label, variant) {
  const link = document.createElement("a");
  link.className = "btn with-icon" + (variant ? " " + variant : "");
  link.href = "index.html";

  const icon = document.createElement("span");
  icon.className = "icon";
  icon.innerHTML = HOME_ICON_SVG;
  link.appendChild(icon);
  link.appendChild(document.createTextNode(label || "Home"));
  return link;
}

/* Marks the current page in the header nav. */
function highlightCurrentNav() {
  let here = window.location.pathname.split("/").pop() || "index.html";
  // Individual course pages live under the "Courses" nav item.
  if (here === "course.html") here = "index.html";
  document.querySelectorAll(".site-header nav a").forEach((link) => {
    if (link.getAttribute("href") === here) {
      link.setAttribute("aria-current", "page");
    }
  });
}

/* Wires the footer "Reset my progress" link, wherever it appears. */
function wireResetLink() {
  const link = document.querySelector("#reset-progress-link");
  if (!link) return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const ok = window.confirm(
      "Reset all progress? This clears your quiz results, final test result, " +
      "and certificate name. This can't be undone."
    );
    if (!ok) return;
    resetProgress();
    window.location.href = "index.html";
  });
}

/*
 * Opened straight off disk (file://), the page has no origin to send, so
 * YouTube refuses to play the embeds ("Error 153"). Nothing in the page can
 * work around that, so say so plainly instead of showing a broken player.
 */
function warnIfFileProtocol() {
  if (window.location.protocol !== "file:") return;
  const main = document.querySelector("main");
  if (!main) return;

  const warning = document.createElement("p");
  warning.className = "notice notice-warn";
  warning.textContent =
    "This page was opened directly from a file, so the YouTube players won't " +
    "load (they need a real web address to check against). Serve the folder " +
    "over http instead — from the Self-made folder, run: " +
    "python3 -m http.server 4321 — then open http://localhost:4321. " +
    "The \"Watch on YouTube\" links below each player work either way.";
  main.insertBefore(warning, main.firstChild);
}

document.addEventListener("DOMContentLoaded", () => {
  highlightCurrentNav();
  wireResetLink();
  warnIfFileProtocol();
});
