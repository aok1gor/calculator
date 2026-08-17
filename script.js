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
let str = "";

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

// Creating function that updates the value of the 1 rand
const button1 = document.querySelector("#n1");
button1.addEventListener("click", function () {
str = str + "1"
});

const button2 = document.querySelector("#n2");
button2.addEventListener("click", function () {
str = str + "2"
});

const button3 = document.querySelector("#n3");
button3.addEventListener("click", function () {
str = str + "3"
});

const button4 = document.querySelector("#n4");
button4.addEventListener("click", function () {
str = str + "4"
});

const button5 = document.querySelector("#n5");
button5.addEventListener("click", function () {
str = str + "5"
});

const button6 = document.querySelector("#n6");
button6.addEventListener("click", function () {
str = str + "6"
});

const button7 = document.querySelector("#n7");
button7.addEventListener("click", function () {
str = str + "7"
});

const button8 = document.querySelector("#n8");
button8.addEventListener("click", function () {
str = str + "8"
});

const button9 = document.querySelector("#n9");
button9.addEventListener("click", function () {
str = str + "9"
});

const button0 = document.querySelector("#n0");
button0.addEventListener("click", function () {
str = str + "0"
});

const display = document.querySelector(".display");

const buttons = document.querySelectorAll(".button");

buttons.forEach(button => {
    button.addEventListener("click", function () {
        display.textContent = str; 
        console.log(str);
    });
});

//const displayUpdate = document.querySelector("button");
//displayUpdate.addEventListener
//})