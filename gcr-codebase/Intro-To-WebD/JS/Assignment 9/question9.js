/**
 * Question 9: Multi-JQuery Widgets
 * Demonstrates:
 * 1. Version 1 ($jqVersion1, v3.7.1) -> handles carousel slider rotation
 * 2. Version 2 ($jqVersion2, v2.2.4) -> manages modal popups for notifications
 * 3. Version 1 ($jqVersion1, v3.7.1) -> highlights active widget
 * 4. Version 2 ($jqVersion2, v2.2.4) -> attaches tooltips on hover
 * 5. jQuery.noConflict(true) -> ensures both versions operate simultaneously without collision
 */

// Verify and display loaded versions in UI chips
console.log("jQuery Version 1 Active:", window.$jqVersion1.fn.jquery);
console.log("jQuery Version 2 Active:", window.$jqVersion2.fn.jquery);

// --- MODULE 1: Controlled strictly by Version 1 ($jqVersion1) ---
(function ($v1) {
  $v1(document).ready(function () {
    $v1("#v1BadgeLabel").text("Instance #1: jQuery v" + $v1.fn.jquery + " ($jqVersion1)");

    var $slides = $v1(".carousel-slide");
    var totalSlides = $slides.length;
    var currentSlide = 0;

    function showSlide(index) {
      $slides.removeClass("active-slide").hide();
      $slides.eq(index).fadeIn(350).addClass("active-slide");
    }

    // 1. Version 1 -> handles carousel slider rotation
    $v1("#btnNextSlide").on("click", function () {
      currentSlide = (currentSlide + 1) % totalSlides;
      showSlide(currentSlide);
    });

    $v1("#btnPrevSlide").on("click", function () {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      showSlide(currentSlide);
    });

    // Auto rotate every 4 seconds using Version 1
    setInterval(function () {
      currentSlide = (currentSlide + 1) % totalSlides;
      showSlide(currentSlide);
    }, 4000);

    // 3. Version 1 -> highlights active widget
    $v1(".widget-item").on("click", function () {
      $v1(".widget-item").removeClass("active-widget");
      $v1(this).addClass("active-widget");
    });
  });
})(window.$jqVersion1);


// --- MODULE 2: Controlled strictly by Version 2 ($jqVersion2) ---
(function ($v2) {
  $v2(document).ready(function () {
    $v2("#v2BadgeLabel").text("Instance #2: jQuery v" + $v2.fn.jquery + " ($jqVersion2)");

    var $modal = $v2("#notificationModal");

    // 2. Version 2 -> manages modal popups for notifications
    $v2("#btnOpenNotifyModal").on("click", function () {
      $modal.css("display", "flex").hide().fadeIn(250);
    });

    $v2("#btnCloseModal, #btnModalConfirm").on("click", function () {
      $modal.fadeOut(250);
    });

    // Close on backdrop click
    $modal.on("click", function (e) {
      if (e.target === this) {
        $modal.fadeOut(250);
      }
    });

    // 4. Version 2 -> attaches tooltips on hover
    $v2(".widget-item").hover(
      function () {
        var tooltipText = $v2(this).data("tooltip");
        var $tooltip = $v2(this).find(".custom-tooltip");
        $tooltip.text(tooltipText).stop(true, true).fadeIn(150);
      },
      function () {
        $v2(this).find(".custom-tooltip").stop(true, true).fadeOut(150);
      }
    );
  });
})(window.$jqVersion2);
