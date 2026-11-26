/**
 * Question 5: Team Members Directory
 * Demonstrates jQuery DOM Traversal methods:
 * 1. Manager click -> traverses to direct reports (.next() / .find())
 * 2. Employee hover -> reveals adjacent contact info using .next()
 * 3. Department click -> styles all department children using .children()
 * 4. Employee click -> highlights sibling employees using .siblings()
 * 5. Collapse/expand -> uses .parent() and .find()
 */

$(document).ready(function () {
  console.log("Q5: Team Members Directory initialized successfully.");

  // 1. Click a manager -> highlight all direct reports
  $(".manager-card").on("click", function () {
    var $manager = $(this);
    // Locate direct reports container adjacent to manager
    var $reportsContainer = $manager.next(".reports-container");
    var $reports = $reportsContainer.find(".employee-header");

    // Toggle highlight class on reports
    $reports.toggleClass("highlight-reports");
  });

  // 2. Hover on an employee -> show contact info using .next()
  $(".employee-header").hover(
    function () {
      // Traverse to immediately following sibling (.contact-info) using .next()
      $(this).next(".contact-info").stop(true, true).slideDown(200);
    },
    function () {
      // Hide using .next() on mouse leave
      $(this).next(".contact-info").stop(true, true).slideUp(200);
    }
  );

  // 3. Click on a department header -> change background of all members using .children()
  $(".department-header").on("click", function (e) {
    // Prevent if the collapse button itself was clicked
    if ($(e.target).hasClass("btn-toggle-team")) return;

    var $deptCard = $(this).closest(".department-card");
    var $deptBody = $deptCard.find(".department-body");

    // Access direct children of department body using .children()
    var $children = $deptBody.children();

    // Toggle custom background tint on children elements
    if ($deptBody.data("tinted")) {
      $children.css("background-color", "");
      $deptBody.data("tinted", false);
    } else {
      $children.css("background-color", "rgba(56, 189, 248, 0.08)");
      $deptBody.data("tinted", true);
    }
  });

  // 4. Select an employee -> highlight sibling employees using .siblings()
  $(".employee-header").on("click", function (e) {
    e.stopPropagation();

    var $currentWrap = $(this).closest(".employee-card-wrap");
    // Find sibling employee wraps using .siblings()
    var $siblingWraps = $currentWrap.siblings(".employee-card-wrap");

    // Remove highlight from all others first, then toggle on siblings
    $(".employee-header").removeClass("highlight-siblings");
    $siblingWraps.find(".employee-header").toggleClass("highlight-siblings");
  });

  // 5. Collapse/expand team using .parent() and .find()
  $(".btn-toggle-team").on("click", function (e) {
    e.stopPropagation();

    // Traverse up using .parent() and find .department-body
    var $headerActions = $(this).parent(); // .dept-actions
    var $deptHeader = $headerActions.parent(); // .department-header
    var $deptCard = $deptHeader.parent(); // .department-card

    // Use .find() on parent to locate the body container
    var $deptBody = $deptCard.find(".department-body");

    $deptBody.slideToggle(300);
  });
});
