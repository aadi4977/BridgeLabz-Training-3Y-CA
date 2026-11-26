/**
 * Question 4: Special Offer Banner
 * Demonstrates jQuery animation effects:
 * hide(), show(), slideUp(), slideDown(), slideToggle(), fadeIn(), fadeOut(),
 * and automated 5-second banner rotation using timers with fadeIn/fadeOut.
 */

$(document).ready(function () {
  console.log("Q4: Special Offer Banner initialized successfully.");

  var $targetBanner = $("#manualTargetBanner");
  var $stateBadge = $("#targetBannerState");

  // Helper to update target banner state indicator
  function updateTargetState() {
    var isVis = $targetBanner.is(":visible");
    $stateBadge.text("State: " + (isVis ? "Visible" : "Hidden"));
  }

  // 1. "Hide" button -> hide specific banners
  $("#btnHideBanner").on("click", function () {
    $targetBanner.hide(300, function () {
      updateTargetState();
    });
  });

  // 2. "Show" button -> show hidden banners
  $("#btnShowBanner").on("click", function () {
    $targetBanner.show(300, function () {
      updateTargetState();
    });
  });

  // 3. "Slide Up/Down" buttons -> toggle banners
  $("#btnSlideUp").on("click", function () {
    $targetBanner.slideUp(400, function () {
      updateTargetState();
    });
  });

  $("#btnSlideDown").on("click", function () {
    $targetBanner.slideDown(400, function () {
      updateTargetState();
    });
  });

  $("#btnSlideToggle").on("click", function () {
    $targetBanner.slideToggle(400, function () {
      updateTargetState();
    });
  });

  // 4. "Fade In/Fade Out" -> show/hide banners gradually
  $("#btnFadeOut").on("click", function () {
    $targetBanner.fadeOut(500, function () {
      updateTargetState();
    });
  });

  $("#btnFadeIn").on("click", function () {
    $targetBanner.fadeIn(500, function () {
      updateTargetState();
    });
  });

  // 5. Automatically rotate through banners every 5 seconds using .fadeIn()/.fadeOut()
  var $carouselBanners = $(".promo-banner");
  var totalBanners = $carouselBanners.length;
  var currentBannerIndex = 0;
  var autoRotateInterval = null;
  var isAutoRotating = true;

  function rotateToNextBanner() {
    var $current = $carouselBanners.eq(currentBannerIndex);
    currentBannerIndex = (currentBannerIndex + 1) % totalBanners;
    var $next = $carouselBanners.eq(currentBannerIndex);

    // Fade out current, then fade in next
    $current.fadeOut(600, function () {
      $next.fadeIn(600);
      $("#rotationStatusText").text("Banner " + (currentBannerIndex + 1) + " of " + totalBanners + " (Auto-rotating)");
    });
  }

  function startAutoRotation() {
    if (autoRotateInterval) clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(rotateToNextBanner, 5000);
    isAutoRotating = true;
    $("#btnToggleAutoRotation").text("⏸ Pause Auto-Rotate (5s)").addClass("active-toggle");
  }

  function stopAutoRotation() {
    if (autoRotateInterval) clearInterval(autoRotateInterval);
    autoRotateInterval = null;
    isAutoRotating = false;
    $("#btnToggleAutoRotation").text("▶ Resume Auto-Rotate (5s)").removeClass("active-toggle");
    $("#rotationStatusText").text("Banner " + (currentBannerIndex + 1) + " of " + totalBanners + " (Paused)");
  }

  // Start 5-second automatic rotation
  startAutoRotation();

  // Toggle button for pausing/resuming rotation
  $("#btnToggleAutoRotation").on("click", function () {
    if (isAutoRotating) {
      stopAutoRotation();
    } else {
      startAutoRotation();
    }
  });
});
