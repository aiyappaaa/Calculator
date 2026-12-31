// Find the display element so we can change its text
const display = document.getElementById("display");

// Find every button with the class "btn"
const buttons = document.querySelectorAll(".btn");

// ----- Calculator state -----
let expression = "0";           // Everything shown on screen, e.g. "3+3" or "3+3=6"
let currentInput = "0";         // The number being typed right now, e.g. "3"
let previousInput = null;       // The first number, saved when an operator is pressed
let operator = null;            // The chosen operator: "+", "-", "*" or "/"
let shouldResetInput = false;   // True after an operator: the next digit starts a new number
let justCalculated = false;     // True after "=": the next digit starts a brand-new calculation

// Copy the expression text onto the screen
function updateDisplay() {
  display.textContent = expression;
}

// Reset everything back to the start
function clearAll() {
  expression = "0";
  currentInput = "0";
  previousInput = null;
  operator = null;
  shouldResetInput = false;
  justCalculated = false;
}

// Add a digit (0-9)
function inputNumber(digit) {
  if (justCalculated) {                         // A new digit after "=" starts fresh
    clearAll();
  }

  if (shouldResetInput) {                       // We just pressed an operator
    currentInput = digit;                       // Start a new number
    expression += digit;                        // Add it after the operator on screen
    shouldResetInput = false;
  } else if (currentInput === "0") {            // The number is just "0"
    currentInput = digit;                       // Replace the 0
    expression = expression.slice(0, -1) + digit;  // Remove the old 0 from the screen and add the digit
  } else {                                      // Normal case: add the digit to the number
    currentInput += digit;
    expression += digit;
  }
}

// Add a decimal point, only one per number
function inputDecimal() {
  if (justCalculated) {                         // A new decimal after "=" starts fresh
    clearAll();
  }

  if (shouldResetInput) {                       // Starting a new number after an operator
    currentInput = "0.";
    expression += "0.";                         // Show "0." so the user can keep typing
    shouldResetInput = false;
    return;                                     // Stop here
  }

  if (!currentInput.includes(".")) {            // Only add a dot if the number has none
    currentInput += ".";
    expression += ".";
  }
}

// Do the math for the saved numbers and return the answer as text
function compute() {
  const first = parseFloat(previousInput);      // Convert the saved first number to a number
  const second = parseFloat(currentInput);      // Convert the second number to a number
  let result;

  switch (operator) {
    case "+":
      result = first + second;
      break;
    case "-":
      result = first - second;
      break;
    case "*":
      result = first * second;
      break;
    case "/":
      if (second === 0) {                       // Dividing by zero is not allowed
        return "Error";
      }
      result = first / second;
      break;
  }

  // Round to 10 decimal places to avoid errors like 0.1 + 0.2 = 0.30000000000000004
  return String(parseFloat(result.toFixed(10)));
}

// Handle +, -, * or /
function applyOperator(nextOperator) {
  if (currentInput === "Error") return;         // Ignore operators after an error

  if (justCalculated) {                         // Continue from the result, e.g. "6" then "+"
    expression = currentInput;
    justCalculated = false;
    operator = null;
    previousInput = null;
  }

  // An operator was just pressed with no new number yet: replace it, e.g. "3+" then "*" gives "3*"
  if (operator !== null && shouldResetInput) {
    operator = nextOperator;
    expression = expression.slice(0, -1) + nextOperator;
    return;
  }

  // A calculation is already waiting, so finish it first: "2+3+" shows "5+"
  if (operator !== null) {
    const result = compute();
    if (result === "Error") {                   // Division by zero in the middle of a chain
      currentInput = "Error";
      expression += "=Error";
      previousInput = null;
      operator = null;
      shouldResetInput = true;
      justCalculated = true;
      return;
    }
    currentInput = result;
    expression = result;                        // Screen now shows the intermediate answer
    operator = null;
  }

  previousInput = currentInput;                 // Save the number on screen as the first number
  operator = nextOperator;                      // Remember the operator
  expression += nextOperator;                   // Show the operator on screen, e.g. "3+"
  shouldResetInput = true;                      // The next digit starts a new number
}

// Handle "=": finish the calculation and show it, e.g. "3+3=6"
function calculate() {
  if (operator === null || shouldResetInput) {  // Nothing to calculate yet
    return;
  }

  const result = compute();
  currentInput = result;                        // Keep the answer (or "Error") for later use
  expression += "=" + result;                   // Show the full equation on screen

  previousInput = null;
  operator = null;
  shouldResetInput = true;
  justCalculated = true;                        // Next digit starts fresh
}

// Remove the last character typed
function deleteLast() {
  if (justCalculated || currentInput === "Error") {  // After a result or error, DEL clears everything
    clearAll();
    return;
  }

  if (shouldResetInput) {                       // Last character is an operator: remove it
    expression = expression.slice(0, -1);
    currentInput = previousInput;               // Go back to the first number
    previousInput = null;
    operator = null;
    shouldResetInput = false;
    return;
  }

  expression = expression.slice(0, -1);         // Remove the last character from the screen
  currentInput = currentInput.slice(0, -1);     // Remove the last character from the number

  if (currentInput === "") {                    // The whole number was deleted
    currentInput = "0";
    if (operator !== null) {                    // An operator is still on screen, so wait for a new number
      shouldResetInput = true;
    }
  }

  if (expression === "") {                      // Nothing left on screen
    expression = "0";
  }
}

// Runs when any button is clicked
function handleClick(event) {
  const button = event.currentTarget;           // The button that was clicked
  const action = button.dataset.action;         // e.g. "number" or "clear"
  const value = button.dataset.value;           // e.g. "7" or "+"

  switch (action) {
    case "number":
      inputNumber(value);
      break;
    case "decimal":
      inputDecimal();
      break;
    case "operator":
      applyOperator(value);
      break;
    case "equals":
      calculate();
      break;
    case "clear":
      clearAll();
      break;
    case "delete":
      deleteLast();
      break;
  }

  updateDisplay();                              // Refresh the screen after every click
}

// Attach handleClick to every button
buttons.forEach((button) => {
  button.addEventListener("click", handleClick);
});