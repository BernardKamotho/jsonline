// Exporting modules in js
// We do export function, variable, modules etc to make them available for use in other parts of the program.

export const calculator = (x, y) =>{
    let differece = x - y
    console.log("The difference of the two numbers is: ", differece)
}

export const simpleInterest = (principle, rate, time) =>{
    let si = (principle * rate * time) /100
    console.log("The interest gained is: ", si)
}

// create your own function, export it and use it in lesson4e.js