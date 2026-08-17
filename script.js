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
    if (b == 0) {
        return "cannot divide by zero, press clear";
    }
    else return (a / b).toFixed(2);
}

// Setting up the two operands and the operator variables
let number1 = 0;
let number2 = 0;
let number3 = 0;
let operator = "";
let str = "";
let justCalc = false;

// Setting up function operate
function operate (rator, rand1, rand2) {
    switch (rator) {
        case "+":
            return add(rand1, rand2);
            break
        case "-":
            return subtract(rand1,rand2);
            break;
        case "*":
            return multiply(rand1, rand2);
            break;
        case "/":
            return divide(rand1, rand2);
            break;
        }
}

// Creating function that updates the value of the 1 rand
const button1 = document.querySelector("#n1");
button1.addEventListener("click", function () {
    if (justCalc) {
        str = "1"
        justCalc = false;}
    
    else {
        str = str + "1";
    }

    });

const button2 = document.querySelector("#n2");
button2.addEventListener("click", function () {
    if (justCalc) {
        str = "2"
        justCalc = false;}
    
    else {
        str = str + "2";
    }
});

const button3 = document.querySelector("#n3");
button3.addEventListener("click", function () {
    if (justCalc) {
        str = "3"
        justCalc = false;}
    else {
        str = str + "3";
    }});

const button4 = document.querySelector("#n4");
button4.addEventListener("click", function () {
    if (justCalc) {
        str = "4"
        justCalc = false;}
    
    else {
        str = str + "4";
    }});

const button5 = document.querySelector("#n5");
button5.addEventListener("click", function () {
    if (justCalc) {
        str = "5"
        justCalc = false;}
    else {
        str = str + "5";
    }});

const button6 = document.querySelector("#n6");
button6.addEventListener("click", function () {
    if (justCalc) {
        str = "6"
        justCalc = false;}
        
    else {
        str = str + "6";
    }});

const button7 = document.querySelector("#n7");
button7.addEventListener("click", function () {
    if (justCalc) {
        str = "7"
        justCalc = false;}
    else {
        str = str + "7";
    }});

const button8 = document.querySelector("#n8");
button8.addEventListener("click", function () {
    if (justCalc) {
        str = "8"
        justCalc = false;}
    else {  
        str = str + "8";
    }});

const button9 = document.querySelector("#n9");
button9.addEventListener("click", function () {
    if (justCalc) {
        str = "9"
        justCalc = false;}
    else {
        str = str + "9";
    }});

const button0 = document.querySelector("#n0");
button0.addEventListener("click", function () {
    if (justCalc) {
        str = "0"
        justCalc = false;}
    else {
        str = str + "0";
    }});

const display = document.querySelector(".display");

const buttons = document.querySelectorAll(".button");

buttons.forEach(button => {
    button.addEventListener("click", function () {
        display.textContent = str; 
        console.log(str);
    });
});

let str2 = "";
let result = 0;
const addb = document.querySelector("#addb")
addb.addEventListener("click", function (){
    if (!str.includes("+")) {
        number1 = Number(str);
        str = str + "+";
        display.textContent = str;
        operator = "+";
    }
    
    else if (operator == "+") {
        number2 = str.split("+")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "+";
        operator = "+";
    }

    else if (operator == "-") {
        number2 = str.split("-")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "+";
        operator = "+";
    }

    else if (operator == "*") {
        number2 = str.split("*")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "+";
        operator = "+";
    }

    else if (operator == "/") {
        number2 = str.split("/")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "+";
        operator = "+";
    }
})

const subb = document.querySelector("#subb")

subb.addEventListener("click", function () {
    if (!str.includes("-")) {
        number1 = Number(str);
        str = str + "-";
        display.textContent = str;
        operator = "-";
    }
    
    else if (operator == "+") {
        number2 = str.split("+")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "-";
        operator = "-";
    }

    else if (operator == "-") {
        number2 = str.split("-")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "-";
        operator = "-";
    }

    else if (operator == "*") {
        number2 = str.split("*")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "-";
        operator = "-";
    }

    else if (operator == "/") {
        number2 = str.split("/")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "-";
        operator = "-";
    }
});

const multb = document.querySelector("#multb")

multb.addEventListener("click", function () {
    if (!str.includes("*")) {
        number1 = Number(str);
        str = str + "*";
        display.textContent = str;
        operator = "*";
    }
    
    else if (operator == "+") {
        number2 = str.split("+")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "*";
        operator = "*";
    }

    else if (operator == "-") {
        number2 = str.split("-")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "*";
        operator = "*";
    }

    else if (operator == "*") {
        number2 = str.split("*")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "*";
        operator = "*";
    }

    else if (operator == "/") {
        number2 = str.split("/")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "*";
        operator = "*";
    }
});

const divb = document.querySelector("#divb")

divb.addEventListener("click", function () {
    if (!str.includes("/")) {
        number1 = Number(str);
        str = str + "/";
        display.textContent = str;

        operator = "/";
    }
    
    else if (operator == "+") {
        number2 = str.split("+")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "/";
        operator = "/";
    }

    else if (operator == "-") {
        number2 = str.split("-")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "/";
        operator = "/";
    }

    else if (operator == "*") {
        number2 = str.split("*")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "/";
        operator = "/";
    }

    else if (operator == "/") {
        number2 = str.split("/")[1]
        number2 = Number(number2);
        result = operate(operator, number1, number2);
        number1 = result;
        str = result + "/";
        operator = "/";
    }
});

const enter = document.querySelector("#enter")

enter.addEventListener("click", function () {
    if (str.includes("+")) {
        number2 = str.split("+")[1];
        number2 = Number(number2);
        str = operate("+", number1, number2);
        str = String(str);
        number1 = operate("+", number1, number2);
        display.textContent = str;
        justCalc = true;
    }
    else if (str.includes("-")) {
        number2 = str.split("-")[1];
        number2 = Number(number2);
        str = operate("-", number1, number2);
        str = String(str);
        number1 = operate("-", number1, number2);
        display.textContent = str;
        justCalc = true;
    }
    else if (str.includes("*")) {
        number2 = str.split("*")[1];
        number2 = Number(number2);
        str = operate("*", number1, number2);
        str = String(str);
        number1 = operate("*", number1, number2);
        display.textContent = str;
        justCalc = true;
    }
    else if (str.includes("/")) {
        number2 = str.split("/")[1];
        number2 = Number(number2);
        str = operate("/", number1, number2);
        str = String(str);
        number1 = operate("/", number1, number2);
        display.textContent = str;
        justCalc = true;
    }

    else {
        number2 = Number(str);
        str = operate(operator, number1, number2);
        str = String(str);
        display.textContent = str;
    }
});

const clear = document.querySelector("#clear");
clear.addEventListener("click", function () {
    number1 = 0;
    number2 = 0;
    str = "";
    display.textContent = "";
})