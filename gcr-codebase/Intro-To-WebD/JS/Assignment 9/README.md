# Assignment 9: jQuery Core, Traversal, Effects & Event Architecture

This directory contains complete, production-grade solutions for **Assignment 9 (jQuery Core, Traversal, Effects & Advanced Architecture)** based on `"Lec27-29 JQuery Assignment.pdf"`.

Each question is developed with dedicated, separate HTML and JavaScript files adhering to semantic HTML5 standards, responsive modern dark UI design, extensive comments explaining key jQuery concepts, and at least 5 elements/scenarios where applicable.

---

## 📁 Directory Structure

```text
Assignment 9/
├── index.html          # Interactive Master Dashboard Hub linking all 10 questions
├── README.md           # Comprehensive architectural documentation & verification guide
├── question1.html      # Q1: Welcome Page Greeting (HTML)
├── question1.js        # Q1: Time-based greeting, quote rotation, visibility toggle & click alert
├── question2.html      # Q2: Product Highlight (HTML)
├── question2.js        # Q2: Click highlight, hover details, favorite toggle, discount attribute & stock alert
├── question3.html      # Q3: Interactive FAQ (HTML)
├── question3.js        # Q3: Slide toggle, hover color, dblclick collapse all, focus/blur traversal
├── question4.html      # Q4: Special Offer Banner (HTML)
├── question4.js        # Q4: Hide/Show, Slide Up/Down, Fade In/Out, and 5-second automatic rotation
├── question5.html      # Q5: Team Members Directory (HTML)
├── question5.js        # Q5: Traversal (.next(), .children(), .siblings(), .parent().find())
├── question6.html      # Q6: Event Subscription Panel (HTML)
├── question6.js        # Q6: Subscribe/Unsubscribe states, .on() delegation, .off() unbinding, DOM insertion
├── question7.html      # Q7: Search Courses (HTML)
├── question7.js        # Q7: Real-time .keyup() search, .css() text highlight, visibility filter, count display
├── question8.html      # Q8: Dynamic Blog Posts (HTML)
├── question8.js        # Q8: .append(), .prepend(), .remove(), .before()/.after() tag injection & keyword filter
├── question9.html      # Q9: Multi-jQuery Widgets (HTML)
├── question9.js        # Q9: jQuery.noConflict(true) isolating jQuery 3.7.1 and jQuery 2.2.4
├── question10.html     # Q10: Registration Form Validation (HTML)
└── question10.js       # Q10: Client validation, email uniqueness check, password length, dynamic .css() borders
```

---

## 📋 Question Breakdown & Core jQuery Concepts

### Q1 – Welcome Page Greeting (`question1.html`, `question1.js`)
- **Scenarios Handled:**
  1. On page load: Detects system hour using `new Date().getHours()` and dynamically presents `"Good Morning"`, `"Good Afternoon"`, or `"Good Evening"` with time segment metrics.
  2. Button `"Change Greeting"`: Cycles through a curated motivational quote library using `.fadeOut()` and `.fadeIn()` smooth transitions.
  3. Toggle visibility: Toggles the welcome announcement container via `.slideToggle()`.
  4. Click alert: Clicking on the greeting container prompts an alert and displays an animated toast.
- **Key jQuery Methods:** `$(document).ready()`, `$(selector).text()`, `$(selector).slideToggle()`, `$(selector).fadeOut()`, `$(selector).fadeIn()`, `$(selector).on('click')`.

---

### Q2 – Product Highlight (`question2.html`, `question2.js`)
- **Scenarios Handled:**
  1. Click on product card: Toggles background highlight styling via `.toggleClass('highlighted')`.
  2. Hover over product: Smoothly expands extra product technical specifications via `.hover()` and `.slideDown()` / `.slideUp()`.
  3. Favorite icon: Clicking the heart icon toggles `.toggleClass('selected')` and updates icon glyph without bubbling (`e.stopPropagation()`).
  4. Attribute selector: Automatically styles discounted items using `$('[data-discount="true"]')`.
  5. Out of stock alert: Evaluates `$(this).data('stock')` and alerts users if the product is out of stock upon click.
- **Key jQuery Methods:** `$(selector).toggleClass()`, `$(selector).hover()`, `$(selector).data()`, `$(selector).find()`, attribute selector `$('[data-discount="true"]')`.

---

### Q3 – Interactive FAQ (`question3.html`, `question3.js`)
- **Scenarios Handled:**
  1. Click on question: Toggles answer visibility using `.next('.faq-answer').slideToggle()`.
  2. Hover: Dynamically changes the question color to cyan highlight on mouseenter and reverts on mouseleave.
  3. Double-click: Collapses all open answers across the accordion using `.slideUp()`.
  4. Focus on answer input: Traverses upward to parent FAQ container via `.closest('.faq-item')` and applies active focus background.
  5. Blur from input: Clears parent background highlight on input blur.
- **Key jQuery Methods:** `.slideToggle()`, `.slideUp()`, `.hover()`, `.on('dblclick')`, `.closest()`, `.on('focus')`, `.on('blur')`.

---

### Q4 – Special Offer Banner (`question4.html`, `question4.js`)
- **Scenarios Handled:**
  1. `"Hide"` button: Hides banner element via `.hide(300)`.
  2. `"Show"` button: Reveals hidden banner element via `.show(300)`.
  3. `"Slide Up/Down"` buttons: Transitions banner height smoothly using `.slideUp()`, `.slideDown()`, and `.slideToggle()`.
  4. `"Fade In/Fade Out"`: Smoothly adjusts banner opacity gradually using `.fadeIn(500)` and `.fadeOut(500)`.
  5. Automatic rotation: Rotates 5 distinct promotional banners every 5 seconds utilizing chained `.fadeOut()` & `.fadeIn()` timers, with pause/resume controls.
- **Key jQuery Methods:** `.hide()`, `.show()`, `.slideUp()`, `.slideDown()`, `.slideToggle()`, `.fadeIn()`, `.fadeOut()`, `setInterval()`.

---

### Q5 – Team Members Directory (`question5.html`, `question5.js`)
- **Scenarios Handled:**
  1. Click manager: Traverses to adjacent reports container and highlights all direct reports.
  2. Hover on employee: Unveils contact credentials container immediately following the employee header using `.next()`.
  3. Click department header: Selects direct children of the department container using `.children()` to apply background tint.
  4. Click individual employee: Highlights all peer colleagues within the same rank/tier using `.siblings()`.
  5. Collapse/Expand team: Traverses to parent container and toggles team body visibility using `.parent()` and `.find()`.
- **Key jQuery Methods:** `.next()`, `.children()`, `.siblings()`, `.parent()`, `.find()`, `.slideToggle()`.

---

### Q6 – Event Subscription Panel (`question6.html`, `question6.js`)
- **Scenarios Handled:**
  1. Subscribe: Enables notifications, updates button state to "Subscribed", and applies active border tint.
  2. Unsubscribe: Disables notifications and reverts button state.
  3. Dynamically add topic: Appends newly formulated topic HTML to the DOM via `.append()` and binds delegated `.on('click')` events.
  4. Remove subscription: Detaches active event handlers via `.off('click')` and animates element removal from DOM.
  5. Dynamic DOM success alert: Generates and prepends temporary notification banners dynamically into `#notificationArea`.
- **Key jQuery Methods:** `.on()`, `.off()`, `.append()`, `.prepend()`, `.remove()`, `.fadeOut()`.

---

### Q7 – Search Courses (`question7.html`, `question7.js`)
- **Scenarios Handled:**
  1. Real-time filtering: Listens to text input keystrokes using `.on('keyup')`.
  2. Text highlighting: Wraps matched characters in a highlight span and styles it directly via `.css()`.
  3. Visibility toggle: Automatically invokes `.show()` for matching courses and `.hide()` for non-matching courses.
  4. Dynamic match counter: Computes visible matches and updates the count chip in real-time ("Showing X of Y courses").
  5. Clear search: Clears input, removes highlights, restores original text, and reveals all courses.
- **Key jQuery Methods:** `.on('keyup')`, `.css()`, `.show()`, `.hide()`, `.text()`, regex text parsing.

---

### Q8 – Dynamic Blog Posts (`question8.html`, `question8.js`)
- **Scenarios Handled:**
  1. `"Add New Post"`: Appends a newly created blog post card to the bottom of the feed using `.append()`.
  2. `"Prepend Featured Post"`: Adds high-priority featured breaking headline to the very top using `.prepend()`.
  3. `"Remove Last Post"`: Targets the final post in the feed and removes it from DOM using `.last().remove()`.
  4. Insert tags: Inserts badge chips before titles using `.before()` and editorial stamps after content using `.after()`.
  5. Keyword highlighter: Dynamically highlights all blog posts that match the entered keyword string.
- **Key jQuery Methods:** `.append()`, `.prepend()`, `.before()`, `.after()`, `.remove()`, `.last()`.

---

### Q9 – Multi-jQuery Widgets (`question9.html`, `question9.js`)
- **Scenarios Handled:**
  1. Version 1 (`$jqVersion1`, jQuery 3.7.1): Manages carousel slider transitions and auto-rotation.
  2. Version 2 (`$jqVersion2`, jQuery 2.2.4): Manages notification modal dialogs (open, close, backdrop click).
  3. Version 1: Highlights selected dashboard widget card on click.
  4. Version 2: Attaches floating tooltips on hover over dashboard widget cards.
  5. `jQuery.noConflict(true)`: Releases both the `$` alias and the `jQuery` global namespace twice, completely decoupling both instances without collision.
- **Key jQuery Methods:** `jQuery.noConflict(true)`, separate scoped IIFEs `(function($v1){...})(window.$jqVersion1)` and `(function($v2){...})(window.$jqVersion2)`.

---

### Q10 – Registration Form Validation (`question10.html`, `question10.js`)
- **Scenarios Handled:**
  1. Name check: Verifies field is not blank and contains valid text.
  2. Email format & uniqueness: Enforces RFC email regular expression syntax and checks against a database of already registered emails (`admin@test.com`, `user@corp.com`, etc.).
  3. Password strength: Enforces a strict minimum of 8 characters.
  4. Password confirmation: Verifies confirmation field matches password input.
  5. 10-Digit phone & terms: Validates 10 numeric digits and required terms checkbox acceptance.
  6. Dynamic invalid styling: Applies red borders and warning tints dynamically using `.css()`, reverting to green on valid entry.
  7. Success confirmation: Injects dynamic welcome confirmation banner upon successful submission.
- **Key jQuery Methods:** `.on('keyup blur')`, `.css()`, `.slideDown()`, `.slideUp()`, `.val()`, `.is(':checked')`.

---

## 🚀 How to Run & Verify

### Running in VS Code
1. Open this directory (`Intro-To-WebD/JS/Assignment 9`) in Visual Studio Code.
2. Right-click on `index.html` and select **"Open with Live Server"** (or simply double-click any `.html` file to open directly in Chrome/Edge/Firefox).
3. The dashboard allows navigation between all 10 question pages and back via the header navigation links.
