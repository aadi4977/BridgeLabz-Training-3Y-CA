/**
 * Question 7: Search Courses
 * Demonstrates:
 * 1. Search input filters courses in real-time using .keyup()
 * 2. Highlight matched text using .css()
 * 3. Toggle visibility of courses not matching search (.show() / .hide())
 * 4. Show count of matched courses dynamically
 * 5. Clear search -> reset list to show all courses
 */

$(document).ready(function () {
  console.log("Q7: Search Courses initialized successfully.");

  var $cards = $(".course-card");
  var totalCourses = $cards.length;

  // Store original HTML of each card's title and description for clean resets
  $cards.each(function () {
    var $card = $(this);
    $card.data("orig-title", $card.find(".course-title").text());
    $card.data("orig-desc", $card.find(".course-desc").text());
  });

  // Filter and highlight logic
  function filterCourses() {
    var query = $("#courseSearchInput").val().trim();
    var matchCount = 0;

    if (query === "") {
      resetCourseList();
      return;
    }

    var regex = new RegExp("(" + query.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&") + ")", "gi");

    $cards.each(function () {
      var $card = $(this);
      var origTitle = $card.data("orig-title");
      var origDesc = $card.data("orig-desc");
      var keywords = $card.attr("data-keywords") || "";
      var fullText = origTitle + " " + origDesc + " " + keywords;

      if (regex.test(fullText)) {
        matchCount++;
        // 3. Toggle visibility: show matching courses
        $card.show();

        // 2. Highlight matched text using .css() styling on newly created spans
        var highlightedTitle = origTitle.replace(regex, '<span class="matched-highlight">$1</span>');
        var highlightedDesc = origDesc.replace(regex, '<span class="matched-highlight">$1</span>');

        $card.find(".course-title").html(highlightedTitle);
        $card.find(".course-desc").html(highlightedDesc);

        // Explicitly apply styling using jQuery .css() as required
        $card.find(".matched-highlight").css({
          "background-color": "#f59e0b",
          "color": "#000000",
          "padding": "1px 4px",
          "border-radius": "3px",
          "font-weight": "bold"
        });
      } else {
        // 3. Toggle visibility: hide non-matching courses
        $card.hide();
      }
    });

    // 4. Show count of matched courses dynamically
    $("#matchCountText").text("Showing " + matchCount + " of " + totalCourses + " courses");

    // Empty state visibility toggle
    if (matchCount === 0) {
      $("#noResults").show();
    } else {
      $("#noResults").hide();
    }
  }

  // 5. Clear search -> reset list to show all courses
  function resetCourseList() {
    $("#courseSearchInput").val("");
    $cards.each(function () {
      var $card = $(this);
      $card.show();
      $card.find(".course-title").text($card.data("orig-title"));
      $card.find(".course-desc").text($card.data("orig-desc"));
    });
    $("#matchCountText").text("Showing " + totalCourses + " of " + totalCourses + " courses");
    $("#noResults").hide();
  }

  // 1. Search input filters courses in real-time using .keyup()
  $("#courseSearchInput").on("keyup", function () {
    filterCourses();
  });

  // 5. Clear button click event
  $("#btnClearSearch").on("click", function () {
    resetCourseList();
    $("#courseSearchInput").focus();
  });
});
