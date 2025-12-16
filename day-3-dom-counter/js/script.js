// DOM Elements
const countDisplay = document.getElementById("count");
const incrementBtn = document.querySelector("#incrementBtn");
const decrementBtn = document.querySelector("#decrementBtn");
const resetBtn = document.querySelector("#resetBtn");

let count = 0;

// Increment
incrementBtn.addEventListener("click", () => {
    count++;
    countDisplay.innerText = count;
});

// Decrement
decrementBtn.addEventListener("click", () => {
    count--;
    countDisplay.innerText = count;
});

// Reset
resetBtn.addEventListener("click", () => {
    count = 0;
    countDisplay.innerText = count;
});
