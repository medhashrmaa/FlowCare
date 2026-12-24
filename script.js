
const moodTips = {
    Happy: "Keep spreading your positive energy! Do something you love. 🌻",
    Calm: "Enjoy this peaceful moment. Take some time for yourself. 🌿",
    Sad: "It's okay to have difficult days. Be gentle with yourself. 💗",
    Irritated: "Take a little break, breathe slowly and give yourself space. 🌸",
    Tired: "You deserve some rest. Drink water and take a relaxing break. 💤"
};

function selectMood(mood) {

    const today = getTodayKey();

    const moodHistory = JSON.parse(
        localStorage.getItem("moodHistory") || "{}"
    );

    moodHistory[today] = mood;

    localStorage.setItem(
        "moodHistory",
        JSON.stringify(moodHistory)
    );

    document.getElementById("mood-message").innerText =
        "Today's mood: " + mood;

    document.getElementById("mood-tip").innerText =
        moodTips[mood];

    if (typeof updateAnalytics === "function") {
        updateAnalytics();
    }
}

// Restore saved mood
const moodRecords = JSON.parse(
    localStorage.getItem("moodHistory") || "{}"
);

const savedMood = moodRecords[getTodayKey()];

if (savedMood && moodTips[savedMood]) {

    document.getElementById("mood-message").innerText =
        "Today's mood: " + savedMood;

    document.getElementById("mood-tip").innerText =
        moodTips[savedMood];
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
let selectedSymptoms = [];

function toggleSymptom(button, symptom) {

    if (selectedSymptoms.includes(symptom)) {
        selectedSymptoms = selectedSymptoms.filter(
            item => item !== symptom
        );

        button.classList.remove("selected");

    } else {
        selectedSymptoms.push(symptom);

        button.classList.add("selected");
    }

    document.getElementById("symptom-message").innerText = "";
}

function getTodayKey() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function saveSymptoms() {

    const severity = document.getElementById("severity").value;
    const notes = document.getElementById("symptom-notes").value;

    const today = getTodayKey();

    const symptomHistory = JSON.parse(
        localStorage.getItem("symptomHistory") || "{}"
    );

    symptomHistory[today] = {
        symptoms: selectedSymptoms,
        severity: selectedSymptoms.length ? severity : "None",
        notes: notes
    };

    localStorage.setItem(
        "symptomHistory",
        JSON.stringify(symptomHistory)
    );

    document.getElementById("symptom-message").innerText =
        "Today's symptoms saved successfully! 💗";
        updateAnalytics();
}
function loadSymptoms() {

    const today = getTodayKey();

    const symptomHistory = JSON.parse(
        localStorage.getItem("symptomHistory") || "{}"
    );

    const savedData = symptomHistory[today];

    if (savedData) {

        selectedSymptoms = savedData.symptoms;

        document.getElementById("severity").value =
            savedData.severity === "None"
            ? "Mild"
            : savedData.severity;

        document.getElementById("symptom-notes").value =
            savedData.notes;

        const buttons = document.querySelectorAll(
            ".symptom-grid button"
        );

        buttons.forEach(button => {

            selectedSymptoms.forEach(symptom => {

                if (button.innerText.includes(symptom)) {
                    button.classList.add("selected");
                }

            });

        });

        document.getElementById("symptom-message").innerText =
            "Today's saved journal loaded! 🌸";
    }
}

loadSymptoms();
let padStock = Number(localStorage.getItem("padStock") || 0);

let stockThreshold = Number(
    localStorage.getItem("stockThreshold") || 5
);

function displayStock() {

    document.getElementById("pad-count").innerText = padStock;

    const status = document.getElementById("stock-status");

    if (padStock === 0) {

        status.innerText = "⚠️ You're out of pads!";
        status.className = "stock-low";

    } else if (padStock <= stockThreshold) {

        status.innerText = "⚠️ Running low! Time to restock.";
        status.className = "stock-low";

    } else {

        status.innerText = "✓ Stock is sufficient.";
        status.className = "stock-good";

    }

    localStorage.setItem("padStock", padStock);
}

function updateStock(amount) {

    padStock = Math.max(0, padStock + amount);

    displayStock();
}

function restockPads() {

    const quantity = Number(
        document.getElementById("restock-quantity").value
    );

    if (!Number.isInteger(quantity) || quantity <= 0) {

        alert("Please enter a valid whole number!");
        return;
    }

    padStock += quantity;

    document.getElementById("restock-quantity").value = "";

    displayStock();
}

function saveThreshold() {

    const input = document.getElementById("stock-threshold");
    const threshold = Number(input.value);

    if (input.value === "" ||
        !Number.isInteger(threshold) ||
        threshold < 0) {

        alert("Please enter a valid threshold!");
        input.value = stockThreshold;
        return;
    }

    stockThreshold = threshold;

    localStorage.setItem("stockThreshold", stockThreshold);

    displayStock();
}

document.getElementById("stock-threshold").value = stockThreshold;

displayStock();
let moodChartInstance;
let symptomChartInstance;
let severityChartInstance;

function updateAnalytics() {

    if (typeof Chart === "undefined") {
        console.warn("Chart.js could not load.");
        return;
    }

    const moodHistory = JSON.parse(
        localStorage.getItem("moodHistory") || "{}"
    );

    const symptomHistory = JSON.parse(
        localStorage.getItem("symptomHistory") || "{}"
    );

    // Count mood frequencies

    const moodCounts = {
        Happy: 0,
        Calm: 0,
        Sad: 0,
        Irritated: 0,
        Tired: 0
    };

    Object.values(moodHistory).forEach(mood => {
        if (mood in moodCounts) {
            moodCounts[mood]++;
        }
    });

    // Count symptom frequencies

    const symptomCounts = {
        Cramps: 0,
        Headache: 0,
        Bloating: 0,
        Fatigue: 0,
        Acne: 0,
        "Back Pain": 0,
        Nausea: 0,
        Cravings: 0
    };

    Object.values(symptomHistory).forEach(entry => {

        entry.symptoms.forEach(symptom => {
            if (symptom in symptomCounts) {
                symptomCounts[symptom]++;
            }
        });

    });

    // Convert severity into numerical values

    const severityMap = {
        None: 0,
        Mild: 1,
        Moderate: 2,
        Severe: 3
    };

    const dates = Object.keys(symptomHistory).sort();

    const severityValues = dates.map(date =>
        severityMap[symptomHistory[date].severity]
    );

    // Remove old charts before updating

    if (moodChartInstance) moodChartInstance.destroy();
    if (symptomChartInstance) symptomChartInstance.destroy();
    if (severityChartInstance) severityChartInstance.destroy();

    // Mood pie chart

    moodChartInstance = new Chart(
        document.getElementById("moodChart"), {
            type: "doughnut",
            data: {
                labels: Object.keys(moodCounts),
                datasets: [{
                    data: Object.values(moodCounts),
                    backgroundColor: [
                        "#f4c76b",
                        "#a8d5ba",
                        "#a9bce8",
                        "#e99aab",
                        "#c9b3e8"
                    ],
                    borderWidth: 2,
                    borderColor: "#ffffff"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        }
    );

    // Symptom bar chart

    symptomChartInstance = new Chart(
        document.getElementById("symptomChart"), {
            type: "bar",
            data: {
                labels: Object.keys(symptomCounts),
                datasets: [{
                    label: "Days Experienced",
                    data: Object.values(symptomCounts),
                    backgroundColor: "#d99cbe",
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        }
    );

    // Severity line chart

    severityChartInstance = new Chart(
        document.getElementById("severityChart"), {
            type: "line",
            data: {
                labels: dates,
                datasets: [{
                    label: "Symptom Severity",
                    data: severityValues,
                    borderColor: "#a34d7c",
                    backgroundColor: "#f2dce9",
                    fill: true,
                    tension: 0.3,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        min: 0,
                        max: 3,
                        ticks: {
                            stepSize: 1,
                            callback: function(value) {
                                return [
                                    "None",
                                    "Mild",
                                    "Moderate",
                                    "Severe"
                                ][value];
                            }
                        }
                    }
                }
            }
        }
    );
}

updateAnalytics();
const phaseData = {

    menstrual: {
        name: "Menstrual Phase 🌸",
        color: "#f2c5d5",
        description: "Your estimated menstrual bleeding window.",
        nutrition: "Include iron-rich foods like lentils, beans and leafy vegetables.",
        movement: "Try gentle stretching or walking if comfortable.",
        hydration: "Drink water regularly.",
        selfcare: "Rest when needed and try a warm compress for cramps."
    },

    follicular: {
        name: "Follicular Phase 🌱",
        color: "#e7d8f3",
        description: "Your body may be preparing for ovulation.",
        nutrition: "Enjoy balanced meals with protein and vegetables.",
        movement: "Try exercise that matches your energy levels.",
        hydration: "Stay hydrated throughout the day.",
        selfcare: "Maintain a consistent sleep routine."
    },

    ovulatory: {
        name: "Estimated Ovulatory Window 🌼",
        color: "#d9eddf",
        description: "Ovulation may occur around this time, but cannot be confirmed by calendar dates.",
        nutrition: "Enjoy a variety of fruits, vegetables and protein sources.",
        movement: "Stay active according to your comfort.",
        hydration: "Drink water regularly, especially during exercise.",
        selfcare: "Pay attention to how your body feels."
    },

    luteal: {
        name: "Luteal Phase 🌙",
        color: "#ded0ed",
        description: "Your body may be approaching its next menstrual period.",
        nutrition: "Include whole grains, nuts and balanced meals.",
        movement: "Try walking, yoga or comfortable exercise.",
        hydration: "Maintain regular water intake.",
        selfcare: "Prioritize sleep, relaxation and stress management."
    }

};
function updateCyclePhase() {

    const lastPeriod = localStorage.getItem("lastPeriod");

    const cycleLength = Number(
        localStorage.getItem("cycleLength")
    );

    const duration = Number(
        localStorage.getItem("periodDuration")
    );

    if (!lastPeriod || cycleLength <= 0 || duration <= 0) {
        return;
    }

    const startDate = new Date(lastPeriod + "T00:00:00");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const cycleDay = Math.round(
        (today - startDate) / (1000 * 60 * 60 * 24)
    ) + 1;

    if (cycleDay > cycleLength || cycleDay < 1) {

        document.getElementById("phase-name").innerText =
            "Cycle Details Need Updating";

        document.getElementById("cycle-day").innerText =
            "Please update your latest period start date.";

        document.getElementById("cycle-progress-bar").style.width =
            "0%";

        document.getElementById("phase-description").innerText =
            "A new cycle phase cannot be estimated yet.";

        ["nutrition", "movement", "hydration", "selfcare"]
            .forEach(tip => {
                document.getElementById(tip + "-tip").innerText =
                    "Awaiting updated cycle details.";
            });

        return;
    }

    const estimatedOvulation = cycleLength - 14;

    let phase;

    if (cycleDay <= duration) {

        phase = "menstrual";

    } else if (estimatedOvulation <= duration) {

        document.getElementById("phase-name").innerText =
            "Phase Uncertain";

        document.getElementById("cycle-day").innerText =
            "Cycle Day " + cycleDay;

        document.getElementById("phase-description").innerText =
            "The entered cycle details do not support this estimation model.";

        document.getElementById("cycle-progress-bar").style.width =
            (cycleDay / cycleLength) * 100 + "%";

        ["nutrition", "movement", "hydration", "selfcare"]
            .forEach(tip => {
                document.getElementById(tip + "-tip").innerText =
                    "Phase-specific suggestions unavailable.";
            });

        return;

    } else if (cycleDay < estimatedOvulation - 1) {

        phase = "follicular";

    } else if (cycleDay <= estimatedOvulation + 1) {

        phase = "ovulatory";

    } else {

        phase = "luteal";

    }

    const data = phaseData[phase];

    document.getElementById("phase-name").innerText = data.name;

    document.getElementById("cycle-day").innerText =
        "Day " + cycleDay + " of your " + cycleLength + "-day cycle";

    document.getElementById("phase-description").innerText =
        data.description;

    document.getElementById("phase-card").style.background =
        data.color;

    document.getElementById("cycle-progress-bar").style.width =
        (cycleDay / cycleLength) * 100 + "%";

    document.getElementById("nutrition-tip").innerText =
        data.nutrition;

    document.getElementById("movement-tip").innerText =
        data.movement;

    document.getElementById("hydration-tip").innerText =
        data.hydration;

    document.getElementById("selfcare-tip").innerText =
        data.selfcare;
}

updateCyclePhase();
const pages = {

    dashboard: [
        "cycle-overview",
        "mood-page",
        "essentials-page"
    ],

    cycle: [
        "cycle-overview",
        "cycle-page",
        "calendar-page"
    ],

    mood: ["mood-page"],

    symptoms: ["symptoms-page"],

    essentials: ["essentials-page"],

    analytics: ["analytics-page"],

    wellness: ["wellness-page"]

};

function showPage(pageName, clickedLink) {

    if (!pages[pageName]) return;

    const sections = document.querySelectorAll(
        ".main-content > section"
    );

    sections.forEach(section => {
        section.classList.add("hidden-page");
    });

    pages[pageName].forEach(id => {

        const section = document.getElementById(id);

        if (section) {
            section.classList.remove("hidden-page");
        }

    });

    document.querySelectorAll("nav a").forEach(link => {
        link.classList.remove("active");
    });

    if (clickedLink) {
        clickedLink.classList.add("active");
    }

    if (pageName === "analytics") {
    setTimeout(() => {
        updateAnalytics();
    }, 100);
}

    window.scrollTo(0, 0);
}

showPage("dashboard", document.querySelector("nav a"));