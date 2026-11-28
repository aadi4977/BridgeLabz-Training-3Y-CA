const BASE_URL = "http://localhost:3004";

const dashboardGridEl = document.getElementById("dashboardGrid");
const warningBannerEl = document.getElementById("warningBanner");
const reloadBtn = document.getElementById("reloadBtn");
const simulateErrorBtn = document.getElementById("simulateErrorBtn");

/**
 * Renders 3 animated placeholder skeleton cards while loading.
 */
function renderSkeletons() {
  warningBannerEl.classList.add("hidden");
  warningBannerEl.textContent = "";

  dashboardGridEl.innerHTML = Array.from({ length: 3 })
    .map(
      () => `
      <div class="stat-card" aria-hidden="true">
        <div class="skeleton-line" style="width: 50%;"></div>
        <div class="skeleton-line skeleton-value"></div>
        <div class="skeleton-line" style="width: 70%; height: 12px;"></div>
      </div>
    `
    )
    .join("");
}

/**
 * Fetches a single endpoint and returns { ok, data } so Promise.all
 * can inspect partial failures without aborting the entire dashboard.
 * @param {string} url
 */
function safeFetch(url) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => ({ ok: true, data }))
    .catch(() => ({ ok: false, data: null }));
}

/**
 * Renders the final metric cards and shows a warning if any API failed.
 * @param {Array<{label: string, endpoint: string, result: {ok: boolean, data: any}}>} metrics
 */
function renderDashboard(metrics) {
  const anyFailed = metrics.some((item) => !item.result.ok);

  if (anyFailed) {
    warningBannerEl.textContent = "Some data could not be loaded.";
    warningBannerEl.classList.remove("hidden");
  } else {
    warningBannerEl.classList.add("hidden");
  }

  dashboardGridEl.innerHTML = metrics
    .map((item) => {
      const count = item.result.ok ? item.result.data.length : "—";
      const statusText = item.result.ok
        ? `Loaded from ${item.endpoint}`
        : `Failed to load ${item.endpoint}`;

      return `
        <article class="stat-card">
          <span class="stat-label">${item.label}</span>
          <span class="stat-value">${count}</span>
          <span class="stat-sub">${statusText}</span>
        </article>
      `;
    })
    .join("");
}

/**
 * Loads all 3 endpoints simultaneously with Fetch + Promise.all.
 * @param {boolean} simulateFailure - Optional flag to test partial failure handling.
 */
async function loadDashboard(simulateFailure = false) {
  renderSkeletons();

  const ordersUrl = simulateFailure
    ? `${BASE_URL}/orders-invalid-endpoint`
    : `${BASE_URL}/orders`;

  const [usersRes, ordersRes, productsRes] = await Promise.all([
    safeFetch(`${BASE_URL}/users`),
    safeFetch(ordersUrl),
    safeFetch(`${BASE_URL}/products`)
  ]);

  renderDashboard([
    { label: "Total Users", endpoint: "/users", result: usersRes },
    { label: "Total Orders", endpoint: "/orders", result: ordersRes },
    { label: "Total Products", endpoint: "/products", result: productsRes }
  ]);
}

reloadBtn.addEventListener("click", () => loadDashboard(false));
simulateErrorBtn.addEventListener("click", () => loadDashboard(true));

loadDashboard(false);
