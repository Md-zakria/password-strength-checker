// =========================================
//  PASSWORD STRENGTH CHECKER — script.js
//  Read top to bottom. Every line explained.
// =========================================


// ── 1. GRAB THE ELEMENTS FROM HTML ───────
//
// document.getElementById() finds an element
// in your HTML by its id="" attribute and
// lets JavaScript control it.

var input         = document.getElementById('passwordInput');
var strengthLabel = document.getElementById('strengthLabel');
var bar1          = document.getElementById('bar1');
var bar2          = document.getElementById('bar2');
var bar3          = document.getElementById('bar3');
var bar4          = document.getElementById('bar4');
var bars          = [bar1, bar2, bar3, bar4]; // group all 4 in an array

var checkLength   = document.getElementById('check-length');
var checkUpper    = document.getElementById('check-upper');
var checkLower    = document.getElementById('check-lower');
var checkNumber   = document.getElementById('check-number');
var checkSpecial  = document.getElementById('check-special');


// ── 2. LISTEN FOR TYPING ─────────────────
//
// addEventListener('input', ...) runs a
// function EVERY TIME the user types a letter.
// 'input' fires on every single keystroke.

input.addEventListener('input', function() {

  // Get whatever the user typed so far
  var password = input.value;

  // Run our check function with that password
  checkPassword(password);

});


// ── 3. THE MAIN CHECK FUNCTION ────────────
//
// This function receives the password text,
// tests it against 5 rules, and updates the
// bars + checklist on screen.

function checkPassword(password) {

  // ── STEP A: Test each rule ──────────────
  //
  // .length gives the number of characters
  // in a string.  "hello".length === 5
  //
  // .test() is a regex method — regex is a
  // pattern matcher. Don't worry about the
  // /pattern/ syntax yet, just know:
  //   /[A-Z]/.test("Hello") === true
  //   /[A-Z]/.test("hello") === false

  var hasLength  = password.length >= 8;
  var hasUpper   = /[A-Z]/.test(password);   // any uppercase A-Z
  var hasLower   = /[a-z]/.test(password);   // any lowercase a-z
  var hasNumber  = /[0-9]/.test(password);   // any digit 0-9
  var hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

  // ── STEP B: Update the checklist ────────
  //
  // updateCheck() is a helper function below.
  // It adds or removes the "passed" CSS class
  // which turns the item green or grey.

  updateCheck(checkLength,  hasLength);
  updateCheck(checkUpper,   hasUpper);
  updateCheck(checkLower,   hasLower);
  updateCheck(checkNumber,  hasNumber);
  updateCheck(checkSpecial, hasSpecial);

  // ── STEP C: Count how many rules passed ─
  //
  // We convert true/false to 1/0 using Number()
  // then add them all up to get a score 0–5.

  var score = Number(hasLength)
            + Number(hasUpper)
            + Number(hasLower)
            + Number(hasNumber)
            + Number(hasSpecial);

  // ── STEP D: Decide strength level ───────
  //
  // Based on score, pick a level:
  //   0-1 rules passed = weak
  //   2   rules passed = fair
  //   3-4 rules passed = good
  //   5   rules passed = strong

  var level = '';

  if (password.length === 0) {
    level = '';                    // nothing typed yet
  } else if (score <= 1) {
    level = 'weak';
  } else if (score === 2) {
    level = 'fair';
  } else if (score <= 4) {
    level = 'good';
  } else {
    level = 'strong';
  }

  // ── STEP E: Update the strength bars ────
  updateBars(level);

  // ── STEP F: Update the label text ───────
  updateLabel(level);
}


// ── 4. HELPER: UPDATE ONE CHECKLIST ITEM ──
//
// classList.add() puts a CSS class on an element
// classList.remove() takes a CSS class off
//
// If passed === true  → add 'passed' class → green
// If passed === false → remove 'passed' class → grey

function updateCheck(element, passed) {
  if (passed) {
    element.classList.add('passed');
  } else {
    element.classList.remove('passed');
  }
}


// ── 5. HELPER: LIGHT UP THE BARS ──────────
//
// First we clear all color classes from all bars.
// Then based on level, we color the right number
// of bars with the right color class.
//
//   weak   → 1 bar red
//   fair   → 2 bars orange
//   good   → 3 bars yellow
//   strong → 4 bars green

function updateBars(level) {

  // Remove all color classes from every bar first
  bars.forEach(function(bar) {
    bar.classList.remove('weak', 'fair', 'good', 'strong');
  });

  // Now add the right class to the right number of bars
  if (level === 'weak') {
    bar1.classList.add('weak');

  } else if (level === 'fair') {
    bar1.classList.add('fair');
    bar2.classList.add('fair');

  } else if (level === 'good') {
    bar1.classList.add('good');
    bar2.classList.add('good');
    bar3.classList.add('good');

  } else if (level === 'strong') {
    bar1.classList.add('strong');
    bar2.classList.add('strong');
    bar3.classList.add('strong');
    bar4.classList.add('strong');
  }
}


// ── 6. HELPER: UPDATE THE LABEL TEXT ──────
//
// We remove all color classes first, then
// set the text content and add the right class.

function updateLabel(level) {

  // Remove old color class
  strengthLabel.classList.remove('weak', 'fair', 'good', 'strong');

  // Set the text and color based on level
  if (level === '') {
    strengthLabel.textContent = 'Start typing to check';
  } else if (level === 'weak') {
    strengthLabel.textContent = 'Weak';
    strengthLabel.classList.add('weak');
  } else if (level === 'fair') {
    strengthLabel.textContent = 'Fair';
    strengthLabel.classList.add('fair');
  } else if (level === 'good') {
    strengthLabel.textContent = 'Good';
    strengthLabel.classList.add('good');
  } else if (level === 'strong') {
    strengthLabel.textContent = 'Strong!';
    strengthLabel.classList.add('strong');
  }
}


// ── 7. SHOW / HIDE PASSWORD ────────────────
//
// This runs when you click the 👁 button.
// input.type is either "password" (hidden dots)
// or "text" (visible characters).
// We just flip between the two.

function toggleVisibility() {
  if (input.type === 'password') {
    input.type = 'text';        // show the password
  } else {
    input.type = 'password';    // hide it again
  }
}