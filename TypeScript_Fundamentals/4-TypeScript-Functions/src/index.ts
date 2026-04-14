// This is the entry point for the application

console.log("===Hello, TypeScript Functions!===");


//function Declarations and Expressions
// Function Declaration syntax

// function functionName(parameters): returnType {
    // function body
    // code to be executed
    // return; // optional return statement
// }

function add(a: number, b: number): number {
    return a + b;
}

console.log("Sum (Function Declaration):", add(5, 3)); // Output: Sum: 8
console.log("Sum (Function Declaration):", add(10, 20)); // Output: Sum: 30

// Function Expression syntax
const multiply = function(a: number, b: number): number {
    return a * b;
};

console.log("Product (Function Expression):", multiply(5, 3)); // Output: Product: 15
console.log("Product (Function Expression):", multiply(10, 20)); // Output: Product: 200

// Arrow Function syntax
const subtract = (a: number, b: number): number => {
    return a - b;
};

console.log("Difference (Arrow Function):", subtract(5, 3)); // Output: Difference: 2
console.log("Difference (Arrow Function):", subtract(10, 20)); // Output: Difference: -10


// optional parameters
function greet(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    } else {
        return `Hello, ${name}!`;
    }
}
console.log(greet("Alice")); // Output: Hello, Alice!
console.log(greet("Bob", "Good morning")); // Output: Good morning, Bob!

// default parameters
function greetWithDefault(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

console.log(greetWithDefault("Charlie")); // Output: Hello, Charlie!
console.log(greetWithDefault("Dave", "Hi")); // Output: Hi, Dave!

// callback functions
function processUserInput(name: string, callback:(message:string)=>void){
    let greeting = `Hello, ${name}`;
    callback(greeting);
}

//passing an anonymous function as a callback
processUserInput("Denis", (message)=> console.log(message)); // Output: Hello, Denis


//callback with Delayed execution
function fetchData(callback: (data: string) => void) {

    console.log("Fetching data...");

    // Simulate an asynchronous operation using setTimeout
    setTimeout(() => {
        const data = "Fetched Data";
        callback(data);
    }, 2000);
}

fetchData((data) => {
    console.log("Callback executed with data:", data);
});

//