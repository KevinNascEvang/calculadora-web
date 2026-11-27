const display = document.querySelector("#display");

let currentInput = "0";
let previousValue = null;
let pendingOperator = null;
let waitingForOperand = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function clearCalculator() {
    currentInput = "0";
    previousValue = null;
    pendingOperator = null;
    waitingForOperand = false;
    updateDisplay();
}

function enterDigit(digit) {
    if (currentInput === "Erro" || waitingForOperand) {
        currentInput = digit;
        waitingForOperand = false;
    } else if (currentInput === "0") {
        currentInput = digit;
    } else if (currentInput.length < 14) {
        currentInput += digit;
    }

    updateDisplay();
}

function enterDecimal() {
    if (currentInput === "Erro" || waitingForOperand) {
        currentInput = "0.";
        waitingForOperand = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function calculate(first, second, operator) {
    if (operator === "+") return first + second;
    if (operator === "-") return first - second;
    if (operator === "*") return first * second;
    if (operator === "/") {
        if (second === 0) return null;
        return first / second;
    }
    return null;
}

function formatResult(value) {
    if (value === null || !Number.isFinite(value)) return "Erro";
    return String(Number(value.toPrecision(12)));
}

function chooseOperator(operator) {
    if (currentInput === "Erro") return;

    if (pendingOperator !== null && waitingForOperand) {
        pendingOperator = operator;
        return;
    }

    if (pendingOperator !== null && !waitingForOperand) {
        const result = calculate(previousValue, Number(currentInput), pendingOperator);
        currentInput = formatResult(result);
        if (currentInput === "Erro") {
            previousValue = null;
            pendingOperator = null;
            waitingForOperand = true;
            updateDisplay();
            return;
        }
    }

    previousValue = Number(currentInput);
    pendingOperator = operator;
    currentInput = "0";
    waitingForOperand = true;
    updateDisplay();
}

function showResult() {
    if (pendingOperator === null || previousValue === null || currentInput === "Erro") return;

    currentInput = formatResult(
        calculate(previousValue, Number(currentInput), pendingOperator)
    );
    previousValue = null;
    pendingOperator = null;
    waitingForOperand = true;
    updateDisplay();
}

const operatorValues = { "÷": "/", "×": "*", "−": "-", "+": "+" };

document.querySelectorAll(".keypad button").forEach((button) => {
    button.addEventListener("click", () => {
        const label = button.textContent.trim();

        if (button.classList.contains("digit")) enterDigit(label);
        if (button.classList.contains("decimal")) enterDecimal();
        if (button.classList.contains("operator")) chooseOperator(operatorValues[label]);
        if (button.classList.contains("equals")) showResult();
        if (button.classList.contains("clear")) clearCalculator();
    });
});
