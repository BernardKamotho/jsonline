// Condtional statements
// 1St if statement - It evaluates a condition and return an answer if the condition is met
let age = 23

if (age < 18){
    console.log("The program is not suitable for you...")
}

console.log("==========================")
// 2nd if ... else statement - It evaluates a condition and return a response if the condition is met otherwise the else block get executed
if(age < 18){
    console.log("The program is not suitable for you...")
}
else{
    console.log("Sit down, Relax and Enjoy...")
}

console.log("==========================")
// create a program that evaluates two numbers i.e number1 and number2 and gives out the largest and the smallest of the numbers.
number1 = 65
number2 = 38

if(number1 > number2){
    console.log("number1 " + number1 + " is greater/largest while number2 " + number2 + " is the smallest")
}
else{
    console.log("number2 " + number2 + " is the largest while number1 "+ number1 + " is the smallest")
}