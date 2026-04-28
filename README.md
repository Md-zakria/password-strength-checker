# 🔐 Password Strength Checker

A beginner-friendly web project built with pure **HTML**, **CSS**, and **JavaScript** — no frameworks, no libraries, no API needed.

---

## 📸 Preview

> Open `index.html` in your browser to see the project live.

---

## 📁 Project Structure

```
password-strength-checker/
│
├── index.html      → Structure of the page (the skeleton)
├── style.css       → All the visual styling (colors, layout, fonts)
└── script.js       → All the logic (checks rules, updates UI live)
```

> ⚠️ All three files must be in the **same folder** to work correctly.

---

## ✨ Features

- 🔴🟠🟡🟢 Live strength bar that updates as you type
- ✅ Checklist of 5 password rules with pass/fail indicators
- 👁️ Show / hide password toggle button
- 🎨 Clean dark UI with smooth animations
- 📱 Works in any modern browser — no setup needed

---

## 🛡️ Password Rules Checked

| Rule | Requirement |
|------|-------------|
| Length | At least 8 characters |
| Uppercase | At least one capital letter (A–Z) |
| Lowercase | At least one small letter (a–z) |
| Number | At least one digit (0–9) |
| Special character | At least one symbol (!@#$%...) |

---

## 📊 Strength Levels

| Rules Passed | Level | Bar Color |
|---|---|---|
| 0 – 1 | Weak | 🔴 Red |
| 2 | Fair | 🟠 Orange |
| 3 – 4 | Good | 🟡 Yellow |
| 5 | Strong | 🟢 Green |

---

## 🚀 How to Run

1. Download all 3 files — `index.html`, `style.css`, `script.js`
2. Put them in the same folder on your computer
3. Double-click `index.html` to open it in your browser
4. Start typing a password and watch it work!

---

## 🧠 Concepts Used

### HTML
- Semantic tags — `<input>`, `<ul>`, `<li>`, `<button>`
- Linking CSS with `<link rel="stylesheet" href="style.css" />`
- Linking JS with `<script src="script.js"></script>`
- `id` attributes to let JavaScript find elements

### CSS
- Flexbox — for centering and side-by-side layouts
- CSS classes added/removed live by JavaScript
- `transition` — smooth color changes on the bars
- `@keyframes` — fade-up animation on page load
- `:hover` — button color change on mouse over
- `::before` pseudo-element — the ✓ and ✗ icons

### JavaScript
- `document.getElementById()` — grabbing HTML elements
- `addEventListener('input', ...)` — fires on every keystroke
- `classList.add()` / `classList.remove()` — change styles live
- Regex — `/[A-Z]/.test(password)` pattern matching
- `if / else` conditions — deciding the strength level
- Functions — breaking code into reusable pieces

---

## 🎨 Color Reference

| Color Variable | Hex | Used For |
|---|---|---|
| Page background | `#0f1117` | Body background |
| Card background | `#1a1d27` | Main card |
| Accent purple | `#6c63ff` | Input focus, links |
| Weak red | `#e74c3c` | Weak password bar |
| Fair orange | `#e67e22` | Fair password bar |
| Good yellow | `#f1c40f` | Good password bar |
| Strong green | `#2ecc71` | Strong password bar |

---

## 🔧 How to Customize

**Change the accent color**
Find `#6c63ff` in `style.css` and replace with any hex color.

**Add a new rule**
1. Add a new `<li id="check-yourRule">` in `index.html`
2. Add `var checkYourRule = document.getElementById('check-yourRule')` in `script.js`
3. Add the logic: `var hasYourRule = /* your condition */`
4. Call `updateCheck(checkYourRule, hasYourRule)`

**Change minimum password length**
In `script.js`, find `password.length >= 8` and change `8` to any number.

---

## 📚 What I Learned Building This

- How HTML, CSS, and JavaScript work together as separate files
- How JavaScript can update the page live without refreshing
- How CSS classes can be used as an on/off switch for styles
- What regex is and how to use it for basic pattern matching
- How to break a problem into small functions

---

## 👨‍💻 Author

**Muhammad Zakria**
Cybersecurity Student — COMSATS University Islamabad

- GitHub: [github.com/Md-zakria](https://github.com/Md-zakria)
- LinkedIn: [linkedin.com/in/muhammad-zakria-9914a0325](https://linkedin.com/in/muhammad-zakria-9914a0325)
- TryHackMe: [tryhackme.com/p/ZAKxOB](https://tryhackme.com/p/ZAKxOB)

---

## 📄 License

This project is open source and free to use for learning purposes.
