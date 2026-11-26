/**
 * Question 6: Event Subscription Panel
 * Demonstrates:
 * 1. Subscribe -> enable notifications
 * 2. Unsubscribe -> disable notifications
 * 3. Dynamically add new subscription topics -> attach .on() click events
 * 4. Remove specific subscription -> detach .off() event and remove item
 * 5. Show success message -> dynamically inserted into DOM on action
 */

$(document).ready(function () {
  console.log("Q6: Event Subscription Panel initialized successfully.");

  // Helper function to insert dynamic success/action alert banner into DOM
  function showBannerMessage(message, isDanger) {
    var bannerClass = isDanger ? "alert-banner danger" : "alert-banner";
    var $banner = $("<div>")
      .addClass(bannerClass)
      .html("<span>" + message + "</span><button style='background:none; border:none; color:inherit; cursor:pointer;'>&times;</button>")
      .hide();

    // Insert dynamically into DOM using .prepend()
    $("#notificationArea").prepend($banner);
    $banner.slideDown(250);

    // Auto-dismiss after 4 seconds
    setTimeout(function () {
      $banner.slideUp(250, function () {
        $(this).remove();
      });
    }, 4000);

    // Manual close button
    $banner.find("button").on("click", function () {
      $banner.slideUp(200, function () {
        $(this).remove();
      });
    });
  }

  // 1 & 2. Subscribe / Unsubscribe click handler using event delegation .on()
  $("#topicsContainer").on("click", ".btn-sub-toggle", function () {
    var $btn = $(this);
    var $item = $btn.closest(".topic-item");
    var topicName = $item.find("h3").text().trim();

    if ($btn.hasClass("is-subscribed")) {
      // Action: Unsubscribe -> disable notifications
      $btn.removeClass("is-subscribed").html("&#128276; Subscribe");
      $item.removeClass("subscribed");
      showBannerMessage("&#128277; Unsubscribed: Notifications disabled for <strong>" + topicName + "</strong>.", true);
    } else {
      // Action: Subscribe -> enable notifications
      $btn.addClass("is-subscribed").html("&#10004; Subscribed");
      $item.addClass("subscribed");
      showBannerMessage("&#9989; Subscribed: Notifications enabled for <strong>" + topicName + "</strong>!", false);
    }
  });

  // 4. Remove specific subscription -> detach .off() event and remove from DOM
  $("#topicsContainer").on("click", ".btn-remove-topic", function () {
    var $item = $(this).closest(".topic-item");
    var topicTitle = $item.find("h3").text().trim();

    // Detach all events from buttons inside this item using jQuery .off()
    $item.find("button").off("click");

    // Remove element with animation
    $item.fadeOut(300, function () {
      $(this).remove();
      showBannerMessage("&#128465; Topic permanently removed: <strong>" + topicTitle + "</strong> (Events detached via .off()).", true);
    });
  });

  // 3. Dynamically add new subscription topics -> attach .on() click events
  $("#btnAddTopic").on("click", function () {
    var title = $("#newTopicTitle").val().trim();
    var desc = $("#newTopicDesc").val().trim();

    if (!title) {
      alert("Please provide a topic title.");
      return;
    }

    if (!desc) {
      desc = "Custom community-generated notification topic.";
    }

    // Build new DOM element
    var newTopicHtml =
      '<article class="topic-item">' +
        '<div class="topic-info">' +
          '<h3>&#128227; ' + $("<div>").text(title).html() + '</h3>' +
          '<p>' + $("<div>").text(desc).html() + '</p>' +
        '</div>' +
        '<div class="topic-actions">' +
          '<button class="btn-sub-toggle">&#128276; Subscribe</button>' +
          '<button class="btn-remove-topic">&#128465; Remove</button>' +
        '</div>' +
      '</article>';

    // Dynamically insert into DOM using .append()
    var $newElem = $(newTopicHtml).hide();
    $("#topicsContainer").append($newElem);
    $newElem.slideDown(300);

    // Reset input fields
    $("#newTopicTitle").val("");
    $("#newTopicDesc").val("");

    // Show dynamic success notification
    showBannerMessage("&#10024; Successfully added new topic: <strong>" + title + "</strong>! Event listeners active via .on().", false);
  });
});
