"use strict";
// Siddhanth Jadhav 
//10th December 2026


/* PLANNING / PSEUDOCODE

1. Initialize score = 0

2. Question 1: [Your question here-- see questions below}

-Variable name personalized to question (no answer1)
- Correct answer:
- How I'll validate and check the answer :

3. Use that structure for all questions.

6. Math: How will I calculate the percentage?

7. Final feedback logic (if / else if / else): */

let score = 0;

// Question 1
const addition = Number(prompt("Question 1: What is 4 + 5?"));
if (addition === 9) {
    score = score + 1;
    alert("Correct! You earned 1 point.");
} else {
    alert("Incorrect. The correct answer is 9.");
}

// Question 2
const subtraction = Number(prompt("Question 2: What is 6 - 2?"));
if (subtraction === 4) {
    score = score + 1;
    alert("Correct! You earned 1 point.");
} else {
    alert("Incorrect. The correct answer is 4.");
}

// Question 3
const multiplication = Number(prompt("Question 3: What is 6 * 6?"));
if (multiplication === 36) {
    score = score + 1;
    alert("Correct! You earned 1 point.");
} else {
    alert("Incorrect. The correct answer is 36.");
}

// Question 4
const division = Number(prompt("Question 4: What is 45 / 9?"));
if (division === 5) {
    score = score + 1;
    alert("Correct! You earned 1 point.");
} else {
    alert("Incorrect. The correct answer is 5.");
}

// Question 5
const college = prompt("Question 5: Which college do I go to?");
if (college === null) {
    alert("Incorrect. You canceled the question. JCCC.");
} else if (college.trim() === "") {
    alert("Incorrect. You left the answer empty. JCCC.");
} else if (college.trim().toLowerCase() === "jccc") {
    score = score + 1;
    alert("Correct! You earned 1 point.");
} else {
    alert("Incorrect. JCCC.");
}

// Calculate percentage using math
const percentage = (score / 5) * 100;

if (score === 3) {
    console.log("Three out of five! You are more than halfway to a perfect score!");
}

// Final feedback using if / else if / else
//If statement that uses an alert statement about their score
if (score === 5) {
    alert("Excellent! You answered every question correctly!");
} else if (score >= 3) {
    alert("Good job! Keep practicing for a perfect score.");
} else {
    alert("Keep practicing! Try the quiz again.");
}

// Final summary alert
alert("Your final score is " + score + " out of 5 (" + percentage + "%).");