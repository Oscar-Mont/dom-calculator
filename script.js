//Variables
let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = "";

// DOM Elements Selection
const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons-grid > button")

//Buttons event listener
buttons.forEach(btn => { btn.addEventListener('click', () => manageClick(btn)); });

function manageClick(btn) {
    const value = btn.textContent;
    if (isNaN(value) === false || value === ".") {
        manageNumber(value);
    } else if (["+", "-", "*", "/"].includes(value)) {
        manageOperator(value);
        return;
    } else if (value === "=") {
        manageEqual();
    } else if (value === "Clear") {
        clear();
    }
}

function manageNumber(value) {
    if (value === ".") {
        if (operator === "" && firstNumber.includes(".")) return;
        if (operator !== "" && secondNumber.includes(".")) return;
    }

    if (operator !== "") {
        secondNumber += value;
        display.textContent = secondNumber;
    } else {
        firstNumber += value;
        display.textContent = firstNumber;
    }

}

function manageOperator(value) {
    if (operator != "") {
        alert("La calculadora solo soporta una operación a la vez.")
        clear();
        return;
    } else {
        operator = value;
        display.textContent = value;
    }

}

function manageEqual() {
    if (firstNumber === "" || secondNumber === "" || operator === "") { return } else {
        operate(firstNumber, secondNumber, operator);
    }

}

function clear() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    result = "";
    display.textContent = "";
}

function operate(firstNumber, secondNumber, operator) {
    let a = Number(firstNumber);
    let b = Number(secondNumber);
    if (operator === "/" && b === 0) {
        clear();
        alert("error, no se puede dividir entre cero");
        return;
    };

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            result = a / b;
            break;
    }
    result = String(result);
    display.textContent = result;
    firstNumber = "";
    secondNumber = "";
    operator = "";
}