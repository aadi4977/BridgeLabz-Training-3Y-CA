/**
 * Question 3: Interactive FAQ
 * Demonstrates jQuery slide animations, hover event color styling,
 * double-click mass actions, and focus/blur traversal with closest().
 */

$(document).ready(function () {
  console.log("Q3: Interactive FAQ initialized successfully.");

  // Original question color variable
  var defaultQuestionColor = "#f8fafc";
  var hoverQuestionColor = "#38bdf8";

  // 1. Click on a question -> toggle answer visibility
  $(".faq-question").on("click", function () {
    var $question = $(this);
    var $answer = $question.next(".faq-answer");

    // Toggle class on question header for icon rotation
    $question.toggleClass("active");

    // Toggle answer using jQuery slideToggle
    $answer.slideToggle(250);
  });

  // 2. Hover -> change question color
  $(".faq-question").hover(
    function () {
      // Mouse enter: change question text color
      $(this).css("color", hoverQuestionColor);
    },
    function () {
      // Mouse leave: revert question text color
      $(this).css("color", defaultQuestionColor);
    }
  );

  // 3. Double-click question -> collapse all answers
  $(".faq-question").on("dblclick", function () {
    console.log("Double-click detected: Collapsing all FAQ answers.");
    $(".faq-answer").slideUp(250);
    $(".faq-question").removeClass("active");
  });

  // 4. Focus on answer input (if any) -> highlight parent question
  $(".answer-feedback-input").on("focus", function () {
    // Traverse up to parent .faq-item and apply highlighted styling
    var $parentItem = $(this).closest(".faq-item");
    $parentItem.addClass("parent-highlighted");
    $parentItem.find(".faq-question").css("background", "#1e3a5f");
  });

  // 5. Blur from input -> reset background color
  $(".answer-feedback-input").on("blur", function () {
    var $parentItem = $(this).closest(".faq-item");
    $parentItem.removeClass("parent-highlighted");
    $parentItem.find(".faq-question").css("background", "transparent");
  });

  // Handle feedback button click demonstration
  $(".btn-feedback-submit").on("click", function (e) {
    e.preventDefault();
    var $input = $(this).siblings(".answer-feedback-input");
    var query = $input.val().trim();
    if (query) {
      alert("Feedback query submitted: '" + query + "'");
      $input.val("");
    } else {
      alert("Please enter a question or comment first.");
    }
  });
});
