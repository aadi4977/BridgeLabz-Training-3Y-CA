/**
 * Question 1: Welcome Page Greeting
 * Demonstrates jQuery event handling, DOM manipulation, time-based dynamic logic,
 * and visibility toggling.
 */

$(document).ready(function () {
  console.log("Q1: Welcome Page Greeting initialized successfully.");

  // Motivational quotes library
  var motivationalQuotes = [
    '"The secret of getting ahead is getting started." – Mark Twain',
    '"It always seems impossible until it\'s done." – Nelson Mandela',
    '"Quality is not an act, it is a habit." – Aristotle',
    '"Do what you can, with what you have, where you are." – Theodore Roosevelt',
    '"Success is the sum of small efforts repeated day in and day out." – Robert Collier'
  ];

  var currentQuoteIndex = 0;

  // 1. On page load -> display personalized greeting based on time of day
  function updateTimeBasedGreeting() {
    var now = new Date();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var formattedTime = (hours < 10 ? "0" + hours : hours) + ":" + (minutes < 10 ? "0" + minutes : minutes);

    var greeting = "";
    var segment = "";

    if (hours >= 5 && hours < 12) {
      greeting = "Good Morning, Developer!";
      segment = "Morning";
    } else if (hours >= 12 && hours < 18) {
      greeting = "Good Afternoon, Developer!";
      segment = "Afternoon";
    } else {
      greeting = "Good Evening, Developer!";
      segment = "Evening";
    }

    // Update DOM using jQuery .text() and .html()
    $("#greetingText").text(greeting);
    $("#currentTimeVal").text(formattedTime);
    $("#daySegmentVal").text(segment);
    $("#timeBadge").text("Personalized for " + segment + " (" + formattedTime + ")");
  }

  // Execute greeting on initial load
  updateTimeBasedGreeting();

  // 2. Button "Change Greeting" -> changes text to a motivational quote
  $("#btnChangeGreeting").on("click", function () {
    var selectedQuote = motivationalQuotes[currentQuoteIndex];
    currentQuoteIndex = (currentQuoteIndex + 1) % motivationalQuotes.length;

    // Smooth transition effect using jQuery fade
    $("#greetingText").fadeOut(200, function () {
      $(this).text(selectedQuote).fadeIn(200);
    });

    $("#timeBadge").text("Motivational Quote #" + (currentQuoteIndex === 0 ? motivationalQuotes.length : currentQuoteIndex));
  });

  // 3. Toggle visibility of a welcome message using another button
  $("#btnToggleWelcome").on("click", function () {
    // Uses jQuery slideToggle() for smooth animated visibility toggle
    $("#welcomeMessage").slideToggle(300, function () {
      var isVisible = $("#welcomeMessage").is(":visible");
      $("#btnToggleWelcome").html(
        isVisible ? "&#128065; Hide Welcome Message" : "&#128065; Show Welcome Message"
      );
    });
  });

  // 4. Show an alert when greeting is clicked
  $("#greetingContainer").on("click", function () {
    var currentText = $("#greetingText").text();
    // Trigger native browser alert as required
    alert("Greeting Clicked:\n" + currentText);

    // Optional visual feedback toast
    var toast = $("#alertToast");
    toast.html("<strong>Alert Triggered!</strong><br>" + currentText).fadeIn(300);
    setTimeout(function () {
      toast.fadeOut(300);
    }, 3000);
  });
});
