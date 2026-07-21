/*
 * Progress tracking, backed by localStorage. Shared by every page.
 */

const STORAGE_KEY = "hopeLearningProgress_v1";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { identity: null, videos: {}, finalTest: null };
    return JSON.parse(raw);
  } catch (e) {
    return { identity: null, videos: {}, finalTest: null };
  }
}

function saveProgress(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Identity is set once (name + email) the first time a learner generates a
// certificate, then locked — it is never overwritten by a later call. This
// stops a learner from typing a new name each time to mint unlimited
// certificates from the same browser. It is a client-side safeguard, not a
// real login system: clearing this site's browser storage resets it.
function getIdentity() {
  return loadProgress().identity || null;
}

function setIdentity(identity) {
  const state = loadProgress();
  if (state.identity) return; // already locked in — do not overwrite
  state.identity = identity;
  saveProgress(state);
}

function getVideoResult(videoId) {
  return loadProgress().videos[videoId] || null;
}

function setVideoResult(videoId, result) {
  const state = loadProgress();
  state.videos[videoId] = result;
  saveProgress(state);
}

function isVideoComplete(videoId) {
  const r = getVideoResult(videoId);
  return !!(r && r.passed);
}

function isCourseComplete(course) {
  return course.videos.every((v) => isVideoComplete(v.id));
}

function isCourseUnlocked(courseIndex, courses) {
  if (courseIndex === 0) return true;
  return isCourseComplete(courses[courseIndex - 1]);
}

function allCoursesComplete(courses) {
  return courses.every((c) => isCourseComplete(c));
}

function getFinalTestResult() {
  return loadProgress().finalTest;
}

function setFinalTestResult(result) {
  const state = loadProgress();
  state.finalTest = result;
  saveProgress(state);
}

function isFinalTestPassed() {
  const r = getFinalTestResult();
  return !!(r && r.passed);
}

function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

function courseProgressCounts(course) {
  const total = course.videos.length;
  const done = course.videos.filter((v) => isVideoComplete(v.id)).length;
  return { done, total };
}
