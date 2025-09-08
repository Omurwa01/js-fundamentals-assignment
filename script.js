//  JavaScript Fundamentals Assignment
// 

//  Part 1: Basics (Variables + Conditionals)
function checkAge() {
  let age = document.getElementById("ageInput").value;

  if (age >= 18) {
    document.getElementById("ageResult").textContent = " You are eligible!";
  } else if (age > 0) {
    document.getElementById("ageResult").textContent = " You are not eligible.";
  } else {
    document.getElementById("ageResult").textContent = " Please enter a valid age.";
  }
}

//  Part 2: Functions (Reusable Blocks)
function calculateTotal(price, tax) {
  let total = price + tax;
  document.getElementById("totalResult").textContent = `Total: $${total}`;
  return total;
}

// Example of another function: string formatting
function formatName(name) {
  return name.trim().toUpperCase();
}
console.log(formatName("  emmanuel  ")); // DEMO in console

//  Part 3: Loops
function showCountdown() {
  let list = document.getElementById("countdownList");
  list.innerHTML = ""; // clear old results

  // Countdown using for loop
  for (let i = 5; i >= 1; i--) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }

  // While loop example (logged to console)
  let j = 1;
  while (j <= 3) {
    console.log("While loop number:", j);
    j++;
  }
}

//  Part 4: DOM Manipulation
// 1. Toggle highlight class on click
document.getElementById("toggleBtn").addEventListener("click", function () {
  document.getElementById("toggleText").classList.toggle("highlight");
});

// 2. Add list items dynamically
document.getElementById("addItemBtn").addEventListener("click", function () {
  let list = document.getElementById("dynamicList");
  let newItem = document.createElement("li");
  newItem.textContent = "New Item " + (list.children.length + 1);
  list.appendChild(newItem);
});

// 3. Change text content on load
window.onload = function () {
  document.getElementById("toggleText").textContent = "✅ Page loaded and ready!";
};
