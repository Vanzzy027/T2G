export const functionDemo = () => {
    console.log("=== Functions Demo ===");

      // function functionName(arg1:type,arg2:type):type{
        //function body

        // return value;
    // }

     function sayHello():void{
        console.log("Hello Welcome typescript function session");
    }

    sayHello();

    //Named function
    function greet(name:string):string{
        return "Hello "+name;
    }

    console.log(greet("Denis"))

    // Function types
    const add = (a: number, b: number): number => {
        return a + b;
    };

    const result = add(5, 10);
    const result2 = add(15, 25);
    console.log("Function Result:", result);
    console.log("Function Result 2:", result2);

    // Optional parameters
    const anotherGreet = (name: string, age?: number): string => {
        if (age) {
            return `Hello ${name}, you are ${age} years old.`;
        }
        return `Hello ${name}`;
    };

    console.log(anotherGreet("Alice"));
    console.log(anotherGreet("Bob", 30));

    // Default parameters
    const multiply = (a: number, b: number = 1): number => {
        return a * b;
    };

    console.log(multiply(5));
    console.log(multiply(5, 2));


    // arrow functions 
     const addNumber = (num1:number,num2:number):number => {
        return num1+num2;
    };
    
    console.log(addNumber(10,20));
    console.log(addNumber(100,200));

};
