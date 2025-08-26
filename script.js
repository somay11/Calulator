const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");

let currentInput = "";

// Button click support
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if (value !== null) {
      currentInput += value;
      updateDisplay();
    }
  });
});

// Clear button
clearBtn.addEventListener("click", () => {
  currentInput = "";
  updateDisplay();
});

// Equal button
equalsBtn.addEventListener("click", () => {
  calculate();
});

// Update display
function updateDisplay() {
  display.value = currentInput;
}

// Calculate result
function calculate() {
  try {
    currentInput = eval(currentInput).toString();
  } catch {
    currentInput = "Error";
  }
  updateDisplay();
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (/[0-9+\-*/.]/.test(key)) {
    currentInput += key;
    updateDisplay();
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
  } else if (key === "Escape") {
    currentInput = "";
    updateDisplay();
  }
});
