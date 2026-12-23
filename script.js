
const moodTips = {
    Happy: "Keep spreading your positive energy! Do something you love. 🌻",
    Calm: "Enjoy this peaceful moment. Take some time for yourself. 🌿",
    Sad: "It's okay to have difficult days. Be gentle with yourself. 💗",
    Irritated: "Take a little break, breathe slowly and give yourself space. 🌸",
    Tired: "You deserve some rest. Drink water and take a relaxing break. 💤"
};

function selectMood(mood) {

    localStorage.setItem("todayMood", mood);

    document.getElementById("mood-message").innerText =
        "Today's mood: " + mood;

    document.getElementById("mood-tip").innerText =
        moodTips[mood];
}

// Restore saved mood
const savedMood = localStorage.getItem("todayMood");

if (savedMood && moodTips[savedMood]) {
    selectMood(savedMood);
}
function calculateCycle() {
    const lastPeriod = document.getElementById("last-period").value;
    const cycleLength = Number(document.getElementById("cycle-length").value);
    const duration = Number(document.getElementById("period-duration").value);

    if (!lastPeriod || cycleLength <= 0 || duration <= 0 || duration > cycleLength) {
        alert("Please enter valid cycle details!");
        return;
    }

    const startDate = new Date(lastPeriod + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (startDate > today) {
        alert("Last period date cannot be in the future!");
        return;
    }

    const nextPeriod = new Date(startDate);
    nextPeriod.setDate(startDate.getDate() + cycleLength);

    const periodEnd = new Date(nextPeriod);
    periodEnd.setDate(nextPeriod.getDate() + duration - 1);

    const daysRemaining = Math.round(
        (nextPeriod - today) / (1000 * 60 * 60 * 24)
    );

    document.getElementById("days-remaining").innerText =
        daysRemaining < 0 ? "Date Passed" :
        daysRemaining === 0 ? "Expected Today" :
        daysRemaining + " Days";

    document.getElementById("next-period").innerText =
        "Estimated next period: " + nextPeriod.toDateString();

    document.getElementById("cycle-result").innerText =
        "Expected start: " + nextPeriod.toDateString() +
        "\nExpected end: " + periodEnd.toDateString();

    localStorage.setItem("lastPeriod", lastPeriod);
    localStorage.setItem("cycleLength", cycleLength);
    localStorage.setItem("periodDuration", duration);
}
if (localStorage.getItem("lastPeriod")) {
    document.getElementById("last-period").value =
        localStorage.getItem("lastPeriod");

    document.getElementById("cycle-length").value =
        localStorage.getItem("cycleLength");

    document.getElementById("period-duration").value =
        localStorage.getItem("periodDuration");

    calculateCycle();
}
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

function renderCalendar() {
    const calendarDays = document.getElementById("calendar-days");

    calendarDays.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();

    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

    document.getElementById("month-year").innerText =
        new Date(currentYear, currentMonth).toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastPeriod = localStorage.getItem("lastPeriod");
    const cycleLength = Number(localStorage.getItem("cycleLength"));
    const duration = Number(localStorage.getItem("periodDuration"));

    let startDate, endDate, predictedStart, predictedEnd;

    if (lastPeriod && cycleLength > 0 && duration > 0) {
        startDate = new Date(lastPeriod + "T00:00:00");

        endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + duration - 1);

        predictedStart = new Date(startDate);
        predictedStart.setDate(startDate.getDate() + cycleLength);

        predictedEnd = new Date(predictedStart);
        predictedEnd.setDate(predictedStart.getDate() + duration - 1);
    }

    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        calendarDays.appendChild(empty);
    }

    for (let day = 1; day <= totalDays; day++) {
        const dayBox = document.createElement("div");

        dayBox.classList.add("calendar-day");
        dayBox.innerText = day;

        const date = new Date(currentYear, currentMonth, day);

        if (startDate && date >= startDate && date <= endDate) {
            dayBox.classList.add("logged-period");
        }

        if (predictedStart && date >= predictedStart && date <= predictedEnd) {
            dayBox.classList.add("predicted-period");
        }

        if (date.getTime() === today.getTime()) {
            dayBox.classList.add("today");
        }

        calendarDays.appendChild(dayBox);
    }
}

function changeMonth(direction) {
    const newDate = new Date(currentYear, currentMonth + direction, 1);

    currentMonth = newDate.getMonth();
    currentYear = newDate.getFullYear();

    renderCalendar();
}

renderCalendar();
