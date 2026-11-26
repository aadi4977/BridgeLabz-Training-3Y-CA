/**
 * Question 8: Dynamic Blog Posts
 * Demonstrates:
 * 1. "Add New Post" -> append a new post to the list (.append())
 * 2. "Prepend Featured Post" -> add a post at the top (.prepend())
 * 3. "Remove Last Post" -> delete last element (.remove() on last item)
 * 4. Add tags to posts -> use .before() / .after() for placement
 * 5. Highlight posts with specific keywords dynamically
 */

$(document).ready(function () {
  console.log("Q8: Dynamic Blog Posts initialized successfully.");

  var postCounter = 5;

  // 1. "Add New Post" -> append a new post to the list
  $("#btnAddPost").on("click", function () {
    postCounter++;
    var newPost =
      '<article class="blog-post">' +
        '<div class="post-header">' +
          '<h2 class="post-title">New Blog Post #' + postCounter + ': Cloud Native Frontiers</h2>' +
          '<span class="post-date">Just Now</span>' +
        '</div>' +
        '<p class="post-body">' +
          'Exploring serverless container instances, automatic elasticity, and edge computing deployment models in 2026.' +
        '</p>' +
        '<div class="post-tags-row">' +
          '<span class="post-tag">cloud</span>' +
          '<span class="post-tag">serverless</span>' +
        '</div>' +
      '</article>';

    var $elem = $(newPost).hide();
    // Append to bottom using .append()
    $("#postsContainer").append($elem);
    $elem.slideDown(300);
  });

  // 2. "Prepend Featured Post" -> add a post at the top
  $("#btnPrependPost").on("click", function () {
    postCounter++;
    var featuredPost =
      '<article class="blog-post" style="border-left: 4px solid #f59e0b;">' +
        '<span class="featured-tag">&#11088; Featured Headline</span>' +
        '<div class="post-header">' +
          '<h2 class="post-title">BREAKING: AI Model Efficiency Multiplied in 2026</h2>' +
          '<span class="post-date">Breaking News</span>' +
        '</div>' +
        '<p class="post-body">' +
          'Next-generation quantization methods slash inference energy requirements by 80% while retaining full accuracy.' +
        '</p>' +
        '<div class="post-tags-row">' +
          '<span class="post-tag">featured</span>' +
          '<span class="post-tag">ai</span>' +
        '</div>' +
      '</article>';

    var $elem = $(featuredPost).hide();
    // Prepend to top using .prepend()
    $("#postsContainer").prepend($elem);
    $elem.slideDown(300);
  });

  // 3. "Remove Last Post" -> delete last element
  $("#btnRemoveLast").on("click", function () {
    var $lastPost = $("#postsContainer .blog-post").last();
    if ($lastPost.length === 0) {
      alert("No posts left to remove!");
      return;
    }

    $lastPost.slideUp(300, function () {
      $(this).remove();
    });
  });

  // 4. Add tags to posts -> use .before() / .after() for placement
  var tagsApplied = false;
  $("#btnAddTags").on("click", function () {
    if (tagsApplied) {
      alert("Tags have already been injected using .before() and .after()!");
      return;
    }

    // Insert a badge BEFORE the post title using .before()
    $(".blog-post .post-title").before('<span class="prefix-badge">&#128221; ARTICLE</span>');

    // Insert an editorial stamp AFTER the post description using .after()
    $(".blog-post .post-body").after('<div class="suffix-badge" style="display:inline-block; margin-bottom:10px;">&#10004; Fact-Checked Editorial</div>');

    tagsApplied = true;
    $(this).text("Tags Injected (.before/.after applied)").prop("disabled", true);
  });

  // 5. Highlight posts with specific keywords dynamically
  $("#keywordInput").on("keyup", function () {
    var keyword = $(this).val().trim().toLowerCase();

    if (keyword === "") {
      $(".blog-post").removeClass("keyword-matched");
      return;
    }

    $(".blog-post").each(function () {
      var $post = $(this);
      var text = $post.text().toLowerCase();

      if (text.indexOf(keyword) !== -1) {
        $post.addClass("keyword-matched");
      } else {
        $post.removeClass("keyword-matched");
      }
    });
  });

  // Clear highlight button
  $("#btnClearHighlight").on("click", function () {
    $("#keywordInput").val("");
    $(".blog-post").removeClass("keyword-matched");
  });
});
