//Siddhanth Jadhav 11/20/2026


"use strict";
//Selecting and connecting the JS variables to Html elements
const quote = document.querySelector("#quote");
const title = document.querySelector("#title");
const buttons = document.querySelector("#buttons");

const moods = {
//I added the appropriate background color and text according to mood which is selected.
    happy: {
        name: "Happy",
        bg: "#ffe75d",
        text: "#005f18",
        message: "Life is Short, Have fun, Stay HAPPY and keep Smiling."
    },

    calm: {
        name: "Calm",
        bg: "#ADD8E6",
        text: "#001d45",
        message: "Take a deep breath and Meditate."
    },

    angry: {
        name: "Angry",
        bg: "#ff1515",
        text: "#ffdfdf",
        message: "Take some time off, take deep Breath and Relax."
    },

    sleepy: {
        name: "Sleepy",
        bg: "#D8BFD8",
        text: "#563cff",
        message: "Time to rest and get some sleep."
    }

};

// Function will check which mood button was clicked
// and makes changes according to the selected mood.

function handleMoodButtonClick(moodClick) {

    if (moodClick.target.classList.contains("mood-btn")) {

        const mood = moodClick.target.getAttribute("data-mood");

        const moodSettings = moods[mood];

        document.body.style.backgroundColor = moodSettings.bg;

        document.body.style.color = moodSettings.text;

        quote.textContent = moodSettings.message;

        title.textContent = moodSettings.name;

        console.log("Mood selected:", mood);
        console.log("Mood settings:", moodSettings);

    }

}
//added the event listner to the whole container.
buttons.addEventListener("click", handleMoodButtonClick);
