
function selectMood(mood) {

    // Save selected mood
    localStorage.setItem("todayMood", mood);

    // Display selected mood
    document.getElementById("mood-message").innerText =
        "Today's mood: " + mood + " 💗";

}

// Restore previously selected mood
const savedMood = localStorage.getItem("todayMood");

if (savedMood) {
    document.getElementById("mood-message").innerText =
        "Today's mood: " + savedMood + " 💗";
}
