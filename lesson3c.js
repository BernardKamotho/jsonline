// JS function with parameters
// Parameters are values that get passed as arguments when calling a function.
// Parameters helps us create functions that can be reusable through out a program...
// Parameters appears inside of the brackets of the functions.

function greeting(name){
    console.log("Hello", name, "How have you been?")
}

// From the above example, greeting is the name of the funtion. Inside of the parenthesis, we have "name" as the parameter

greeting("Joseph Simon")
greeting("Margaret Lucy")


console.log("=======================")
// Below is a function that is able to find the product of three numbers
function mutiplication(number1, number2, number3){
    let product = number1 * number2 * number3
    console.log("The product of the numbers is: ", product)
}

mutiplication(10, 5, 6)
mutiplication(12, 6, 7)


console.log("=======================")
// By use of a function that accepts parameters, find the area of a triangle whose base is 20cm and height is 12cm
function triangleArea(base, height){
    let area = 1/2 * base * height
    console.log("The area of the triangle is: ", area, "cm2")
}

triangleArea(20, 12)


console.log("=======================")
// Given the speed as 180 km/hr and the distance covered as 80km, create a function to find the time taken by a vehicle moving from point A to B
function timeChecker(speed, distance){
    let time = distance/speed

    let timeInMinutes = time * 60
    console.log("The time taken is: ", timeInMinutes, "minutes")
}
timeChecker(180, 80)

// Research on arrow functions, and anonymous functions.