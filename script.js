//Variables
let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = "";

// DOM Elements Selection
const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons-grid > button")

//For each button execute the click manager function
buttons.forEach(btn => { btn.addEventListener('click', () => manageClick(btn)); });

function manageClick(btn) {
    const value = btn.textContent;
    //if it is a number or a decimal
    if (isNaN(value) === false || value === ".") {
        manageNumber(value);
    } else if (["+", "-", "*", "/"].includes(value)) {
        manageOperator(value);
        return;
    } else if (value === "=") {
        manageEqual();
    } else if (value === "Limpiar") {
        clear();
    }
}

function manageNumber(value) {
    // if it is a decimal make sure there isn't one already
    if (value === ".") {
        if (operator === "" && firstNumber.includes(".")) return;
        if (operator !== "" && secondNumber.includes(".")) return;
    }
    // if there is an operator, display and concatenate value to second number
    if (operator !== "") {
        secondNumber += value;
        display.textContent = secondNumber;
    } else {
        // if there is no operator and its not a repeated decimal
        //display and concatenate value to first number
        firstNumber += value;
        display.textContent = firstNumber;
    }

}

function manageOperator(value) {
    if (operator != "" || firstNumber === "") {
        //if the operator is already asigned
        //or there is no firstNumber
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
        alert("Error, no se puede dividir entre cero");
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