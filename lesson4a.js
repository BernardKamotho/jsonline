// Arrow functions
// This is a function that was introduced in the ECMA script 6 and they give us the latest/modern way of defining functions in a compact manner.
// At times the arrow function can be said to be an anonymous function why? Because they use the names of the variables they are contained in.
// example:


const sayHello = () =>{
    console.log("This is an arrow function.")
}

sayHello()

console.log("============================")
// create for an arrow function of your own below.
// Below is example 2
const product = () =>{
    let a = 45
    let b = 10
    let c = 16

    let answer = a * b * c
    console.log("The product of the numbers is: ", answer)
}
product()