let currentInput = "";
let operator = "";
let firstOperand = null;

function display(value) {
  const inputField = document.getElementById("input-calculater");
  if (value === ".") {
    // Prevent multiple decimal points
    if (!currentInput.includes(".")) {
      currentInput += value;
    }
  } else {
    currentInput += value;
  }
  inputField.value = currentInput;
}

function Clear() {
  currentInput = "";
  operator = "";
  firstOperand = null;
  document.getElementById("input-calculater").value = currentInput;
}

function del() {
  currentInput = currentInput.slice(0, -1);
  document.getElementById("input-calculater").value = currentInput;
}

function Calculate() {
  if (currentInput === "" || operator === "") return;

  const secondOperand = parseFloat(currentInput);
  let result;

  switch (operator) {
    case "+":
      result = firstOperand + secondOperand;
      break;
    case "-":
      result = firstOperand - secondOperand;
      break;
    case "*":
      result = firstOperand * secondOperand;
      break;
    case "/":
      if (secondOperand !== 0) {
        result = firstOperand / secondOperand;
      } else {
        alert("Cannot divide by zero");
        Clear();
        return;
      }
      break;
  }

  // Show the calculation and result
  document.getElementById(
    "input-calculater"
  ).value = `${firstOperand} ${operator} ${secondOperand} = ${result}`;
  currentInput = "";
  firstOperand = result; // Allow chaining calculations
  operator = ""; // Reset operator
}

function setOperator(op) {
  if (currentInput === "") return;
  if (firstOperand === null) {
    firstOperand = parseFloat(currentInput);
  } else {
    Calculate();
  }
  operator = op;
  currentInput = "";
}
