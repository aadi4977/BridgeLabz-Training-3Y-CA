const API_URL = "http://localhost:3006/users";

const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const submitBtn = document.getElementById("submitBtn");
const feedbackBanner = document.getElementById("feedbackBanner");
const userListEl = document.getElementById("userList");

/**
 * Displays a status banner (success or error).
 * @param {"success"|"error"|null} type
 * @param {string} message
 */
function showFeedback(type, message) {
  if (!type) {
    feedbackBanner.className = "alert hidden";
    feedbackBanner.textContent = "";
    return;
  }

  feedbackBanner.className = `alert ${type === "success" ? "alert-success" : "alert-error"}`;
  feedbackBanner.textContent = message;
}

/**
 * Loads and renders all registered users from the JSON Server.
 */
async function loadUsers() {
  try {
    const response = await axios.get(API_URL);
    userListEl.innerHTML = "";

    response.data.forEach((user) => {
      const li = document.createElement("li");
      li.className = "user-item";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = user.name;

      const emailSpan = document.createElement("span");
      emailSpan.className = "user-email";
      emailSpan.textContent = user.email;

      li.appendChild(nameSpan);
      li.appendChild(emailSpan);
      userListEl.appendChild(li);
    });
  } catch (err) {
    showFeedback(
      "error",
      "Unable to reach JSON Server on port 3006. Run `npm run start:q6` inside Assignment 10."
    );
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showFeedback(null, "");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  if (!name || !email || !password) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "Checking...";

  try {
    // Step 1: Check if email already exists
    const checkResponse = await axios.get(
      `${API_URL}?email=${encodeURIComponent(email)}`
    );

    if (checkResponse.data.length > 0) {
      showFeedback("error", "Email already registered.");
      return;
    }

    // Step 2: Submit new user via Axios POST
    submitBtn.textContent = "Registering...";
    await axios.post(API_URL, { name, email, password });

    showFeedback("success", `User "${name}" registered successfully!`);
    form.reset();
    await loadUsers();
  } catch (err) {
    showFeedback(
      "error",
      "Registration failed. Ensure JSON Server is running on port 3006."
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Register User";
  }
});

loadUsers();
