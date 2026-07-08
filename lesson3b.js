// Javascript Functions
// A function is a block of code that performs a certain action/work
// The structure of a function is given as:
// function keyword, name of the function, parenthesis and body of the fuction

function sayHello(){
    console.log("Hello there. Hope you are doing fine?")
}

// Below we invoke/call our function
sayHello()

console.log("========================")
// Below is a function to add two numbers
function addition(){
    let number1 = 10
    let number2 = 30

    let sum = number1 + number2
    console.log("The sum of the number is: ", sum)
}
addition()

console.log("=========================")
// create a function that is able to calculate the simple interest gained given the pricple as 50000, rate as 7% and time as 8 years. formulae = (p * r * t)/100

function simpleInterest(){
    let r = 7
    let t = 8
    let p = 50000
    let si = (r * t * p)/100
    console.log("The simple interest is: ", si)
}

simpleInterest()