/**
 * Question 2: Product Highlight
 * Demonstrates jQuery event delegation, hover methods, attribute selectors,
 * class toggling, data attributes inspection, and event bubbling prevention.
 */

$(document).ready(function () {
  console.log("Q2: Product Highlight initialized successfully.");

  // 1. Click on a product -> highlight background
  // 5. Show an alert if a product is out of stock (using data attribute)
  $(".product-card").on("click", function (e) {
    var $card = $(this);

    // Toggle highlighted background class
    $card.toggleClass("highlighted");

    // Check data attribute for stock status
    var stockStatus = $card.data("stock"); // checks data-stock
    var productName = $card.find(".product-title").text();

    if (stockStatus === "out") {
      alert("Notice: '" + productName + "' is currently OUT OF STOCK!\nRestocking is scheduled next week.");
    }
  });

  // 2. Hover over a product -> show additional product details
  $(".product-card").hover(
    function () {
      // Mouse enter: slide down or display additional details
      $(this).find(".product-extra-details").stop(true, true).slideDown(200);
    },
    function () {
      // Mouse leave: slide up details
      $(this).find(".product-extra-details").stop(true, true).slideUp(200);
    }
  );

  // 3. Clicking a "Favorite" icon -> toggles a "selected" class
  $(".favorite-btn").on("click", function (e) {
    // Prevent event from bubbling up to the product-card click handler
    e.stopPropagation();

    var $btn = $(this);
    $btn.toggleClass("selected");

    // Toggle filled/outline heart icon dynamically
    if ($btn.hasClass("selected")) {
      $btn.html("&#9829;"); // Filled heart
    } else {
      $btn.html("&#9825;"); // Outlined heart
    }
  });

  // 4. Apply different styles to products with discounts using attribute selector
  // jQuery attribute selector: $('[data-discount="true"]')
  var $discountedProducts = $('[data-discount="true"]');
  $discountedProducts.each(function () {
    $(this).css({
      "border-color": "#f59e0b",
      "box-shadow": "0 4px 15px rgba(245, 158, 11, 0.15)"
    });
  });

  console.log("Applied custom styles to " + $discountedProducts.length + " discounted products via jQuery attribute selector.");
});
