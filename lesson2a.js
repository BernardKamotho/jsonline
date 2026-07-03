// Comparison operators
// They usually evaluates to a boolean(true or false). They are used for comparing two or more values

let number1 = 5
let number2 = 10
let number3 = "5"

console.log(number1 > number2)
console.log(number1 == number2)
console.log(number1 < number2)
console.log(number1 >= number2)
console.log(number1 <= number2)
console.log(number1 != number2)
console.log(number1 === number1) //strict equal to - evaluates both the data type and the value
console.log(number1 !== number1) //strict not equal to - evaluates both the data type and the value

// Logical operators
// They are used in evaluating multiple conditions and they also return a boolean.
// Logical and (&&)
// It evaluate to true only if both of the condition are true
console.log((number1 < number2) && (number2 > number1))

// Logical or(||)
// It evaluates to true if one of the condition/statement is true
console.log((6 > 3) || (3 > 8))

// Logical not (!)
// It negates a statement/reverses a condition
console.log(!(4 < 5))