"use strct";

//Siddhanth Jadhav
//10/12/2026

const calculateButton = document.querySelector("#calculate");
const results = document.querySelector("#results");


calculateButton.addEventListener("click", function () {
  let username = prompt("What is your name?");

  while (username !== null && username.trim() === "") {
    username = prompt("Please enter your name.");
  }

  if (username !== null) {
    username = username.trim();
    const gas = CalcGasAvg();
    const formattedAverage = gas.average.toFixed(2);
    let message;

    if (gas.count === 0) {
      message = `${username}, no gas entries were recorded.`;
    } else if (gas.count === 1) {
      message = `${username}’s gas total is $${formattedAverage}.`;
    } else {
      message = `${username}’s average weekly gas bill is $${formattedAverage}.`;
    }
    results.textContent = `${message} Number of gas entries: ${gas.count}.`;
  } else {
    alert("You clicked Cancel.");
  }
});

function CalcGasAvg() {
  let count = 0;
  let total = 0;
  let average = 0;
  let input = prompt("Enter the gas bill for week 1, or enter -1 to finish.");
  let gasAmount = Number.parseFloat(input);

  while (input !== null && Number(input) !== -1) {
    if (Number.isFinite(gasAmount) && gasAmount === Number(input) && gasAmount >= 0) {
      total += gasAmount;
      count++;
      input = prompt(`Enter the gas bill for week ${count + 1}, or enter -1 to finish.`);
    } else {
      input = prompt(`Please enter a valid gas bill for week ${count + 1}, or enter -1 to finish.`);
    }
    gasAmount = Number.parseFloat(input);
}

  if (count > 0) {
    average = total / count;
  }

  return { average, count };
}
