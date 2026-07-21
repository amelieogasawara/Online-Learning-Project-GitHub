(function () {
  const grid = document.getElementById("course-grid");

  function render() {
    grid.innerHTML = "";
    COURSES.forEach((course, index) => {
      const unlocked = isCourseUnlocked(index, COURSES);
      const complete = isCourseComplete(course);
      const { done, total } = courseProgressCounts(course);
      const pct = total ? Math.round((done / total) * 100) : 0;

      const card = document.createElement("div");
      card.className = "card";

      const badge = complete ? "complete" : unlocked ? "unlocked" : "locked";
      const badgeText = complete ? "Complete" : unlocked ? "In Progress" : "Locked";

      card.innerHTML = `
        <span class="badge ${badge}">${badgeText}</span>
        <h3 style="margin-top:10px;">Course ${course.id}: ${course.title}</h3>
        <div class="meta">${total} lecture${total === 1 ? "" : "s"} · ${done}/${total} complete</div>
        <div class="progress-bar"><div style="width:${pct}%"></div></div>
      `;

      const link = document.createElement("a");
      link.className = unlocked ? "btn" : "btn secondary";
      link.href = unlocked ? `course.html?c=${course.id}` : "#";
      link.textContent = unlocked ? (complete ? "Review Course" : "Continue Course") : "Locked";
      if (!unlocked) {
        link.addEventListener("click", (e) => e.preventDefault());
      }
      card.appendChild(link);
      grid.appendChild(card);
    });

    const finalLink = document.getElementById("final-test-link");
    if (!allCoursesComplete(COURSES)) {
      finalLink.classList.add("secondary");
      finalLink.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Complete all 5 courses to unlock the final test.");
      });
    }
  }

  document.getElementById("reset-progress-link").addEventListener("click", (e) => {
    e.preventDefault();
    if (confirm("This will erase all quiz progress, your final test result, and your saved name on this device. Continue?")) {
      resetProgress();
      render();
    }
  });

  render();
})();
