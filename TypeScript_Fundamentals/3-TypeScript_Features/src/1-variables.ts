export const variable =()=> {

    console.log("=== Variables Demo ===");
    let name: string = "John";
    const age: number = 30;
    var isStudent: boolean = true;
    //string interpolation
    console.log(`Name: ${name}, Age: ${age}, Is Student: ${isStudent}`);
}

export const anotherVariable = ()=> {
    let city: string = "New York";
    const country: string = "USA";
    var isCapital: boolean = false;
    //string interpolation
    console.log(`City: ${city}, Country: ${country}, Is Capital: ${isCapital}`);    
}


