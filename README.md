# 🗂️ Tabbed Content App

## 📌 Overview

The **Tabbed Content App** is a simple interactive web application built using **HTML, CSS, and JavaScript**. It allows users to switch between different tabs (**About**, **Best Time to Visit**, **Attractions**) and view related content without reloading the page.

This project is ideal for beginners to understand **DOM manipulation**, **class toggling**, and **UI state management** in JavaScript.

---

## 🧩 Features

* Three interactive tabs: About, Time to Visit, Attractions
* Only one tab content visible at a time
* Active tab highlighted with background color
* Smooth content switching using CSS classes

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (DOM Manipulation)

---

## ⚙️ How It Works

* All tab buttons and content sections are selected using `document.getElementById()`.
* Initially, only the **About** tab content is visible.
* When a tab button is clicked:

  * The selected button is highlighted
  * Other buttons are reset to inactive state
  * Corresponding content section is shown
  * Remaining sections are hidden using the `d-none` class

---

## 📂 Project Structure

```
tabbed-content-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🧪 JavaScript Logic

```js
function about() {
  aboutBtnEl.style.backgroundColor = "#ffffff";
  timeBtnEl.style.backgroundColor = "#dae2ec";
  attractionsBtnEl.style.backgroundColor = "#dae2ec";

  aboutTabEl.classList.remove("d-none");
  timeTabEl.classList.add("d-none");
  attractionsTabEl.classList.add("d-none");
}
```

Similar logic is used for `timeToVisit()` and `attractions()` functions.

---

## 📚 Concepts Covered

* DOM element selection
* `classList.add()` and `classList.remove()`
* UI state management
* Event handling

---

## 🚀 Future Improvements

* Use a single reusable function for tab switching
* Add animations for tab transitions
* Make the tabs keyboard accessible

---

## 👩‍💻 Author

Created as a practice project to strengthen **JavaScript fundamentals** and **DOM manipulation skills**.

---

⭐ If you find this project useful, feel free to star the repository!
