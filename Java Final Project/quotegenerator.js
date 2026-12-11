
// Siddhanth Jadhav
// WEB 114 Final Project
// Random Quote Generator
// 12/11/2026

"use strict";

/*
Project Explanation
I chose random quote generator project because I wanted 
to create a simple and interactive website that displays different 
motivational quotes. I developed it using HTML for the structure, 
CSS for the Styling, and JavaScript for the functionality. 
JavaScript makes the website interactive by displaying a 
random quote whenever the user clicks a button without reloading 
the page. */


// I Created an array of motivational quotes.
const quotes = [
    "Believe in yourself.",
    "Never give up on your dreams.",
    "Every day is a new opportunity.",
    "Focus on progress, not perfection.",
    "Small steps lead to big results.",
    "Dream big and work hard.",
    "Learn from your mistakes.",
    "Stay positive and keep moving forward.",
    "Success takes time and patience.",
    "Make every day count.",
    "Great things take time.",
    "Your future starts today.",
    "Keep learning and keep growing.",
    "Do something today that makes you proud.",
    "Hard work creates opportunities."
];

// Declared the variables to track the quotes
let count = 0;
let previousIndex = -1;

// Selecting the HTML elements (DOM)

const quoteElement = document.querySelector("#quote");
const countElement = document.querySelector("#count");
const generateButton = document.querySelector("#generate");
const resetButton = document.querySelector("#reset");

// Function to generate a quote
function generateQuote() {

    if (quotes.length === 0) {
        quoteElement.textContent = "No quotes available.";
        return;
    }

// Generated a random index from the array.

    let randomIndex = Math.floor(Math.random() * quotes.length);

// Using "while" loop to avoid using the same qoute twice back to back

    while (randomIndex === previousIndex && quotes.length > 1) {
        randomIndex = Math.floor(Math.random() * quotes.length);
    }

// Display the selected quote on the webpage
    quoteElement.textContent = quotes[randomIndex];

    previousIndex = randomIndex;

  //Using this to avoid displaying the same code twice.
    count = count +1;

// Update the displayed quote counter
    countElement.textContent = count;
}

// Created a function to reset the quote generator for new user

function resetQuotes() {

    count = 0;
    previousIndex = -1;

    quoteElement.textContent = "Click the button to generate a quote.";

    countElement.textContent = count;
}

// Added an event listener to generate a new quote.

generateButton.addEventListener("click", generateQuote);

// Added an event listener to reset the generator

resetButton.addEventListener("click", resetQuotes);
