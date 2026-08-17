// Setting all 4 basic functions
function add (a, b) {
    return a + b;
}
function subtract (a, b) {
    return a - b;
}
function multiply (a, b) {
    return a * b;
}
function divide (a, b) {
    return a / b;
}

// Setting up the two operands and the operator variables
let number1 = 0;
let number2 = 0;
let operator = "";

// Setting up function operate
function operate (rator, rand1, rand2) {
    switch (rator) {
        case "+":
            add(rand1, rand2);
            break
        case "-":
            subtract(rand1,rand2);
            break;
        case "*":
            multiply(rand1, rand2);
            break;
        case "/":
            divide(rand1, rand2);
            break;
        }
}