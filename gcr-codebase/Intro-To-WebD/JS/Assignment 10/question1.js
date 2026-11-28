$(document).ready(function () {
  const API_URL = "http://localhost:3001/products";
  const $searchInput = $("#searchInput");
  const $loading = $("#loadingIndicator");
  const $results = $("#resultsContainer");
  const $errorBanner = $("#errorBanner");

  let activeRequest = null;

  /**
   * Escapes HTML special characters to prevent XSS when rendering API strings.
   * @param {string} value
   * @returns {string}
   */
  function escapeHtml(value) {
    return $("<div>").text(String(value ?? "")).html();
  }

  /**
   * Renders product cards or the empty state message.
   * @param {Array<Object>} products
   */
  function renderProducts(products) {
    $results.empty();

    if (!products || products.length === 0) {
      $results.html('<div class="empty-state" style="grid-column: 1 / -1;">No products found</div>');
      return;
    }

    const cardsHtml = products
      .map((product) => {
        const price = Number(product.price).toFixed(2);
        return `
          <article class="product-card">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
            <h2 class="product-name">${escapeHtml(product.name)}</h2>
            <p class="product-price">$${price}</p>
          </article>
        `;
      })
      .join("");

    $results.html(cardsHtml);
  }

  /**
   * Fetches products from JSON Server with the ?q= query parameter.
   * @param {string} query
   */
  function fetchProducts(query) {
    if (activeRequest && activeRequest.readyState !== 4) {
      activeRequest.abort();
    }

    $errorBanner.addClass("hidden").text("");
    $loading.removeClass("hidden");

    const trimmedQuery = query.trim();
    const requestUrl = trimmedQuery
      ? `${API_URL}?q=${encodeURIComponent(trimmedQuery)}`
      : API_URL;

    activeRequest = $.ajax({
      url: requestUrl,
      method: "GET",
      dataType: "json",
      success: function (data) {
        renderProducts(data);
      },
      error: function (xhr, status) {
        if (status === "abort") return;
        $results.empty();
        $errorBanner
          .removeClass("hidden")
          .text("Unable to reach JSON Server on port 3001. Run `npm run start:q1` inside Assignment 10.");
      },
      complete: function () {
        $loading.addClass("hidden");
      }
    });
  }

  $searchInput.on("input", function () {
    fetchProducts($(this).val());
  });

  // Initial load of all products
  fetchProducts("");
});
