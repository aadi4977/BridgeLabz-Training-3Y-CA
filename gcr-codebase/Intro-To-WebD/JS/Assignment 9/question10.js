/**
 * Question 10: Registration Form Validation
 * Demonstrates:
 * 1. Check Name field -> not empty
 * 2. Check Email field -> valid format and uniqueness check
 * 3. Check Password -> minimum 8 characters
 * 4. Show success message if all fields valid
 * 5. Highlight invalid fields dynamically with red border using .css()
 */

$(document).ready(function () {
  console.log("Q10: Registration Form Validation initialized successfully.");

  // Mock database of registered/taken emails
  var registeredEmails = [
    "admin@test.com",
    "user@corp.com",
    "existing@domain.com",
    "student@bridgelabz.com",
    "demo@developer.com"
  ];

  // Helper function to set field error styling using jQuery .css()
  function setFieldError($field, $errorElem, message) {
    // 5. Highlight invalid fields dynamically with red border using .css()
    $field.css({
      "border": "2px solid #ef4444",
      "background-color": "rgba(239, 68, 68, 0.05)"
    });
    $errorElem.text(message).slideDown(150);
  }

  // Helper function to reset field valid styling using jQuery .css()
  function setFieldSuccess($field, $errorElem) {
    $field.css({
      "border": "2px solid #10b981",
      "background-color": "rgba(16, 185, 129, 0.05)"
    });
    $errorElem.slideUp(150);
  }

  // Individual field validations
  function validateName() {
    var $name = $("#fieldName");
    var val = $name.val().trim();
    if (val.length === 0) {
      setFieldError($name, $("#nameError"), "Full name is required and cannot be empty.");
      return false;
    }
    setFieldSuccess($name, $("#nameError"));
    return true;
  }

  function validateEmail() {
    var $email = $("#fieldEmail");
    var val = $email.val().trim().toLowerCase();
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!val || !emailRegex.test(val)) {
      setFieldError($email, $("#emailError"), "Please enter a valid email address (e.g., name@domain.com).");
      return false;
    }

    // 2. Uniqueness check against existing records
    if (registeredEmails.indexOf(val) !== -1) {
      setFieldError($email, $("#emailError"), "This email address is already registered. Please choose another.");
      return false;
    }

    setFieldSuccess($email, $("#emailError"));
    return true;
  }

  function validatePassword() {
    var $pass = $("#fieldPassword");
    var val = $pass.val();

    // 3. Check Password -> minimum 8 characters
    if (val.length < 8) {
      setFieldError($pass, $("#passwordError"), "Password must be at least 8 characters in length (current: " + val.length + ").");
      return false;
    }

    setFieldSuccess($pass, $("#passwordError"));
    return true;
  }

  function validateConfirmPassword() {
    var $confirm = $("#fieldConfirmPassword");
    var passVal = $("#fieldPassword").val();
    var confirmVal = $confirm.val();

    if (confirmVal === "" || confirmVal !== passVal) {
      setFieldError($confirm, $("#confirmPasswordError"), "Passwords do not match.");
      return false;
    }

    setFieldSuccess($confirm, $("#confirmPasswordError"));
    return true;
  }

  function validatePhone() {
    var $phone = $("#fieldPhone");
    var val = $phone.val().trim();
    var phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(val)) {
      setFieldError($phone, $("#phoneError"), "Please enter a valid 10-digit phone number.");
      return false;
    }

    setFieldSuccess($phone, $("#phoneError"));
    return true;
  }

  function validateTerms() {
    var isChecked = $("#fieldTerms").is(":checked");
    if (!isChecked) {
      $("#termsError").slideDown(150);
      return false;
    }
    $("#termsError").slideUp(150);
    return true;
  }

  // Real-time validation triggers on keyup and blur
  $("#fieldName").on("keyup blur", validateName);
  $("#fieldEmail").on("keyup blur", validateEmail);
  $("#fieldPassword").on("keyup blur", validatePassword);
  $("#fieldConfirmPassword").on("keyup blur", validateConfirmPassword);
  $("#fieldPhone").on("keyup blur", validatePhone);
  $("#fieldTerms").on("change", validateTerms);

  // Form Submission
  $("#registrationForm").on("submit", function (e) {
    e.preventDefault();

    var isNameValid = validateName();
    var isEmailValid = validateEmail();
    var isPassValid = validatePassword();
    var isConfirmValid = validateConfirmPassword();
    var isPhoneValid = validatePhone();
    var isTermsValid = validateTerms();

    var allValid = isNameValid && isEmailValid && isPassValid && isConfirmValid && isPhoneValid && isTermsValid;

    if (allValid) {
      // 4. Show success message if all fields valid
      var userName = $("#fieldName").val().trim();
      var userEmail = $("#fieldEmail").val().trim();

      $("#successDetails").html(
        "Welcome, <strong>" + userName + "</strong>! A verification link has been dispatched to <strong>" + userEmail + "</strong>."
      );

      $("#successMessage").slideDown(300);

      // Reset form and styles
      $("#registrationForm")[0].reset();
      $(".form-input").css({
        "border": "1px solid #334155",
        "background-color": "#0f172a"
      });

      // Scroll to success banner
      $("html, body").animate({ scrollTop: $("#successMessage").offset().top - 20 }, 300);
    } else {
      $("#successMessage").slideUp(200);
    }
  });
});
