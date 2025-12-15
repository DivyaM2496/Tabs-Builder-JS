let aboutBtnEl = document.getElementById("aboutButton");
let timeBtnEl = document.getElementById("timeToVisitButton");
let attractionsBtnEl = document.getElementById("attractionsButton");

let aboutTabEl = document.getElementById("aboutTab");
let timeTabEl = document.getElementById("timeToVisitTab");
let attractionsTabEl = document.getElementById("attractionsTab");

timeTabEl.classList.add("d-none");
attractionsTabEl.classList.add("d-none");

function about() {
    aboutBtnEl.style.backgroundColor = "#ffffff";
    timeBtnEl.style.backgroundColor = "#dae2ec";
    attractionsBtnEl.style.backgroundColor = "#dae2ec";

    aboutTabEl.classList.remove("d-none");
    timeTabEl.classList.add("d-none");
    attractionsTabEl.classList.add("d-none");
}

function timeToVisit() {
    aboutBtnEl.style.backgroundColor = "#dae2ec";
    timeBtnEl.style.backgroundColor = "#ffffff";
    attractionsBtnEl.style.backgroundColor = "#dae2ec";

    aboutTabEl.classList.add("d-none");
    timeTabEl.classList.remove("d-none");
    attractionsTabEl.classList.add("d-none");
}

function attractions() {
    aboutBtnEl.style.backgroundColor = "#dae2ec";
    timeBtnEl.style.backgroundColor = "#dae2ec";
    attractionsBtnEl.style.backgroundColor = "#ffffff";

    timeTabEl.classList.add("d-none");
    aboutTabEl.classList.add("d-none");
    attractionsTabEl.classList.remove("d-none");
}
