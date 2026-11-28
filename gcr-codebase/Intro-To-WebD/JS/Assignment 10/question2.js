const API_URL = "http://localhost:3002/employees";

const employeeListEl = document.getElementById("employeeList");
const loadingEl = document.getElementById("loadingIndicator");
const errorBannerEl = document.getElementById("errorBanner");

/**
 * Displays or clears the error banner.
 * @param {string|null} message
 */
function showError(message) {
  if (!message) {
    errorBannerEl.classList.add("hidden");
    errorBannerEl.textContent = "";
    return;
  }
  errorBannerEl.textContent = message;
  errorBannerEl.classList.remove("hidden");
}

/**
 * Updates a single employee row's DOM to reflect the given status.
 * @param {HTMLElement} rowEl
 * @param {string} status - "active" or "inactive"
 */
function updateRowStatusUI(rowEl, status) {
  const pillEl = rowEl.querySelector(".status-pill");
  const buttonEl = rowEl.querySelector(".toggle-btn");
  const isActive = status === "active";

  pillEl.textContent = isActive ? "Active" : "Inactive";
  pillEl.className = `status-pill ${isActive ? "status-active" : "status-inactive"}`;

  buttonEl.textContent = isActive ? "Set Inactive" : "Set Active";
  buttonEl.dataset.status = status;
}

/**
 * Sends a PATCH request using XMLHttpRequest to toggle an employee's status.
 * Optimistically updates UI first, and reverts if the request fails.
 * @param {number} employeeId
 * @param {HTMLElement} rowEl
 */
function toggleEmployeeStatus(employeeId, rowEl) {
  showError(null);
  const buttonEl = rowEl.querySelector(".toggle-btn");
  const previousStatus = buttonEl.dataset.status;
  const nextStatus = previousStatus === "active" ? "inactive" : "active";

  // Optimistic UI update
  updateRowStatusUI(rowEl, nextStatus);
  buttonEl.disabled = true;

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", `${API_URL}/${employeeId}`, true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onreadystatechange = function () {
    if (xhr.readyState !== XMLHttpRequest.DONE) return;

    buttonEl.disabled = false;
    if (xhr.status >= 200 && xhr.status < 300) {
      return;
    }

    // Revert UI on HTTP error
    updateRowStatusUI(rowEl, previousStatus);
    showError(`Failed to update employee #${employeeId} (HTTP ${xhr.status || "Network Error"}). UI reverted.`);
  };

  xhr.onerror = function () {
    buttonEl.disabled = false;
    updateRowStatusUI(rowEl, previousStatus);
    showError(`Network error while updating employee #${employeeId}. UI reverted.`);
  };

  xhr.send(JSON.stringify({ status: nextStatus }));
}

/**
 * Renders the list of employees into the dashboard.
 * @param {Array<Object>} employees
 */
function renderEmployees(employees) {
  employeeListEl.innerHTML = "";

  if (!employees || employees.length === 0) {
    employeeListEl.innerHTML = '<div class="empty-state">No employees found.</div>';
    return;
  }

  employees.forEach((emp) => {
    const row = document.createElement("div");
    row.className = "employee-row";

    const info = document.createElement("div");
    info.className = "employee-info";

    const nameSpan = document.createElement("span");
    nameSpan.className = "employee-name";
    nameSpan.textContent = emp.name;

    const pill = document.createElement("span");
    pill.className = "status-pill";

    info.appendChild(nameSpan);
    info.appendChild(pill);

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "btn btn-secondary toggle-btn";
    toggleBtn.addEventListener("click", () => toggleEmployeeStatus(emp.id, row));

    row.appendChild(info);
    row.appendChild(toggleBtn);

    updateRowStatusUI(row, emp.status);
    employeeListEl.appendChild(row);
  });
}

/**
 * Fetches all employees via XMLHttpRequest.
 */
function fetchEmployees() {
  loadingEl.classList.remove("hidden");
  showError(null);

  const xhr = new XMLHttpRequest();
  xhr.open("GET", API_URL, true);

  xhr.onload = function () {
    loadingEl.classList.add("hidden");
    if (xhr.status >= 200 && xhr.status < 300) {
      const employees = JSON.parse(xhr.responseText);
      renderEmployees(employees);
    } else {
      showError(`Error loading employees (HTTP ${xhr.status}).`);
    }
  };

  xhr.onerror = function () {
    loadingEl.classList.add("hidden");
    showError("Unable to reach JSON Server on port 3002. Run `npm run start:q2` inside Assignment 10.");
  };

  xhr.send();
}

fetchEmployees();
