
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

