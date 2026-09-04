const displayMain = document.getElementById("display-main");
const displayResult = document.getElementById("display-result");
const keypad = document.querySelector(".calculator-keys");

let expression = "0";
let result = "";
let evaluated = false;

const operators = {
  add: "+",
  subtract: "−",
  multiply: "×",
  divide: "÷",
};

function updateDisplay() {
  displayMain.textContent = expression;

  if (result && !evaluated) {
    displayResult.textContent = "= " + result;
    displayResult.style.display = "block";
  } else {
    displayResult.textContent = "";
    displayResult.style.display = "none";
  }
}

function calculate(str) {
  try {
    const math = str.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");

    if (/[+\-*/]$/.test(math)) return "";

    const value = Function("return " + math)();

    return isFinite(value) ? parseFloat(value.toFixed(10)).toString() : "";
  } catch {
    return "";
  }
}

keypad.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn) return;

  const value = btn.dataset.value;
  const action = btn.dataset.action;

  if (action === "clear") {
    expression = "0";
    result = "";
    evaluated = false;
    updateDisplay();
    return;
  }

  if (btn.classList.contains("number")) {
    if (evaluated || expression === "0") {
      expression = value;
      evaluated = false;
    } else if (
      value !== "." ||
      !expression
        .split(/[+\−×÷]/)
        .pop()
        .includes(".")
    ) {
      expression += value;
    }
  } else if (btn.classList.contains("operator")) {
    evaluated = false;
    const symbol = operators[action];

    if (/[+\−×÷]$/.test(expression)) {
      expression = expression.slice(0, -1) + symbol;
    } else {
      expression += symbol;
    }
  } else if (action === "calculate") {
    if (result && !evaluated) {
      expression = result;
      result = "";
      evaluated = true;
    }
  } else if (action === "backspace") {
    if (evaluated) {
      expression = "0";
      evaluated = false;
    } else {
      expression = expression.length > 1 ? expression.slice(0, -1) : "0";
    }
  }

  result = calculate(expression);
  updateDisplay();
});

updateDisplay();
