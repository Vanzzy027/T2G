// This is the entry point for the application
console.log("====TypeScript Variables====")

// let const and var

// first letter btween a-z or A-Z or _ or $
// after that 0-9 also allowed
// no space allowed
// case sensitive
// cannot use reserved keywords

let firstName: string = "Denis"
let lastName: string = "Wachira"
let age: number = 30
let isMarried: boolean = false

const pi: number = 3.14
// pi = 3.1456 // error
var city: string = "Nairobi"

// console.log(firstName, lastName, age, isMarried, pi, city)

// string interpolation
console.log("====String Interpolation====")
console.log(`My name is ${firstName} ${lastName}. I am ${age} years old. I live in ${city}.`)



// string concatenation
console.log("====String Concatenation====")
console.log("My name is " + firstName + " " + lastName + ". I am " + age + " years old. I live in " + city + ".")

// simple math
console.log("====Simple Math====")
let a: number = 10
let b: number = 5
console.log("Addition: " + (a + b))
console.log("Subtraction: " + (a - b))
console.log("Multiplication: " + (a * b))
console.log("Division: " + (a / b))

// arrays
console.log("====Arrays====")
// let numbers: number[] = [1, 2, 3, 4, 5]
let numbers: Array<number> = [1, 2, 3, 4, 5]
let fruits: string[] = ["Apple", "Banana", "Orange"]
let mixed: (string | number)[] = [1, "Two", 3, "Four"]

console.log("Numbers: " + numbers)
console.log("Fruits: " + fruits)
console.log("Mixed: " + mixed)

// accessing array elements
console.log("First number: " + numbers[0])
console.log("Second fruit: " + fruits[1])
console.log("Third mixed element: " + mixed[2])

// array length
console.log("Length of numbers array: " + numbers.length)
console.log("Length of fruits array: " + fruits.length)
console.log("Length of mixed array: " + mixed.length)

// adding elements to array
numbers.push(6)
fruits.push("Grapes")
mixed.push(5)
console.log("Arrays after push operation:")
console.log("Numbers after push: " + numbers)
console.log("Fruits after push: " + fruits)
console.log("Mixed after push: " + mixed)

// removing elements from array
numbers.pop()
fruits.pop()
mixed.pop()
console.log("First element removed:")
console.log("Numbers after pop: " + numbers)
console.log("Fruits after pop: " + fruits)
console.log("Mixed after pop: " + mixed)

// objects
 console.log("--TypeScript Objects--");

let person: { firstName: string; lastName: string; age: number; isMarried: boolean; hobbies: string[] , role: string[] } = {
  firstName: "Denis",
  lastName: "Wachira",
  age: 30,
  isMarried: false,
  hobbies: ["Reading", "Traveling", "Swimming"],
  role: ["Trainer", "Developer"] 
}

let car: { make: string; model: string; year: number; isElectric: boolean } 

car = {
  make: "Tesla",
  model: "Model 3",
  year: 2021,
  isElectric: true
}

console.log("Person: " + JSON.stringify(person));
// console.log("First Name: " + person.firstName)
console.log("First Name: " + person["firstName"])

console.log("Last Name: " + person["lastName"])
console.log("Age: " + person["age"])
console.log("Is Married: " + person["isMarried"])

// updating object properties
person.age = 31
// person["age"] = 31
person["isMarried"] = true
console.log("Updated Person: " + JSON.stringify(person));


console.log("Car: " + JSON.stringify(car));
console.log("Car Make: " + car.make)
console.log("Car Model: " + car.model)
console.log("Car Year: " + car.year)
console.log("Is Car Electric: " + car.isElectric)

// tuples
console.log("--TypeScript Tuples--");
let myCar: [string, number] = ["Toyota", 2020]

    //  myCar = [2020,"Toyota"] //error
    console.log(`My Car: ${myCar[0]} and Year: ${myCar[1]}`)
   myCar[1] =2024
   console.log(`My Car: ${myCar[0]} and Year: ${myCar[1]}`)

// control structures
console.log("====Control Structures====")

// if statement syntax
// if (condition) {
  // code to be executed if condition is true
// } else {
  // code to be executed if condition is false
// }

let age2: number = 20
if (age2 >= 18) {
  console.log("You are an adult.")
} else {
  console.log("You are a minor.")
}

let num: number = 10
if (num > 0) {
  console.log(num + " is positive")
} else if (num < 0) {
  console.log(num + " is negative")
} else {
  console.log(num + " is zero")
}

// switch statement syntax
// switch (expression) {
//   case value1:
//     // code to be executed if expression === value1
//     break;
//   case value2:
//     // code to be executed if expression === value2
//     break;
//   default:
//     // code to be executed if expression doesn't match any case
// }

let day: number = 3
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Invalid day");
}

// loops
console.log("====Loops====")

// for loop
for (let i = 0; i < 5; i++) {
  console.log("For Loop Iteration: " + i)
}

// while loop
let j = 0
while (j < 5) {
  console.log("While Loop Iteration: " + j)
  j++
}

// do-while loop
let k = 0
do {
  console.log("Do-While Loop Iteration: " + k)
  k++
} while (k < 5)


// for...of loop
for (let fruit of fruits) {
  console.log("Fruit: " + fruit)
}
// for...in loop
for (let index in fruits) {
  console.log("Fruit at index " + index + ": " + fruits[index])
}