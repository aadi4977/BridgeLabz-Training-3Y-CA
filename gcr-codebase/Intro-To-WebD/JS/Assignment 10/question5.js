const API_URL = "http://localhost:3005/timetable";

const weekdaySelect = document.getElementById("weekdaySelect");
const timetableContainer = document.getElementById("timetableContainer");
const loadingEl = document.getElementById("loadingIndicator");
const errorBannerEl = document.getElementById("errorBanner");

/**
 * Renders the classes for the selected day or "No classes today." if empty.
 * @param {Array<Object>} classes
 */
function renderTimetable(classes) {
  timetableContainer.innerHTML = "";

  if (!classes || classes.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No classes today.";
    timetableContainer.appendChild(empty);
    return;
  }

  classes.forEach((cls) => {
    const card = document.createElement("article");
    card.className = "class-card";

    const details = document.createElement("div");

    const subjectEl = document.createElement("h2");
    subjectEl.className = "class-subject";
    subjectEl.textContent = cls.subject;

    const facultyEl = document.createElement("p");
    facultyEl.className = "class-faculty";
    facultyEl.textContent = `Faculty: ${cls.faculty}`;

    details.appendChild(subjectEl);
    details.appendChild(facultyEl);

    const timeEl = document.createElement("span");
    timeEl.className = "class-time";
    timeEl.textContent = cls.time;

    card.appendChild(details);
    card.appendChild(timeEl);
    timetableContainer.appendChild(card);
  });
}

/**
 * Fetches timetable entries for a given weekday using Fetch API.
 * @param {string} day
 */
async function fetchTimetable(day) {
  errorBannerEl.classList.add("hidden");
  errorBannerEl.textContent = "";
  loadingEl.classList.remove("hidden");

  try {
    const response = await fetch(`${API_URL}?day=${encodeURIComponent(day)}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    renderTimetable(data);
  } catch (err) {
    timetableContainer.innerHTML = "";
    errorBannerEl.textContent =
      "Unable to reach JSON Server on port 3005. Run `npm run start:q5` inside Assignment 10.";
    errorBannerEl.classList.remove("hidden");
  } finally {
    loadingEl.classList.add("hidden");
  }
}

weekdaySelect.addEventListener("change", (event) => {
  fetchTimetable(event.target.value);
});

// Initial load for Monday
fetchTimetable(weekdaySelect.value);
