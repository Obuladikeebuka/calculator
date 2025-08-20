
// Stores the current number being typed or result
let current = "0";

// Stores the previous number before an operation
let previous = null;

// Stores the selected operator (+, −, ×, ÷)
let operator = null;

// Flag to reset the screen after an operation
let resetNext = false;

/**
 * Updates the calculator display with the current value
 */
function updateDisplay() {
  document.getElementById("display").textContent = current;
}

/**
 * Appends a number to the current input
 * @param {string} num - The number to add
 */
function appendNumber(num) {
  if (resetNext) {
    // If we just pressed an operator, start fresh
    current = num;
    resetNext = false;
  } else {
    // Otherwise, keep adding digits
    current = current === "0" ? num : current + num;
  }
  updateDisplay();
}

/**
 * Adds a decimal point if not already present
 */
function appendDot() {
  if (!current.includes(".")) {
    current += ".";
    updateDisplay();
  }
}

/**
 * Clears all values and resets the calculator
 */
function clearDisplay() {
  current = "0";
  previous = null;
  operator = null;
  resetNext = false;
  updateDisplay();
}

/**
 * Toggles the sign of the current number
 */
function toggleSign() {
  current = (parseFloat(current) * -1).toString();
  updateDisplay();
}

/**
 * Converts the current number to a percentage
 */
function percent() {
  current = (parseFloat(current) / 100).toString();
  updateDisplay();
}

/**
 * Sets the operator and stores the previous number
 * @param {string} op - The operator (+, −, ×, ÷)
 */
function setOperator(op) {
  if (operator && !resetNext) {
    // If there's already an operator, calculate first
    calculate();
  }
  operator = op;
  previous = current;
  resetNext = true; // Prepare for next number
}

/**
 * Performs the calculation based on stored values
 */
function calculate() {
  if (!operator || previous === null) return;

  // Use eval to calculate the result
  const result = eval(
    `${parseFloat(previous)} ${operator} ${parseFloat(current)}`
  );
  current = result.toString();

  // Reset operator and previous
  operator = null;
  previous = null;
  resetNext = true;

  updateDisplay();
}
