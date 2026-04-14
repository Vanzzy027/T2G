export const controlStatementDemo = () => {
    console.log("=== Control Statements Demo ===");

      let myAge:number = 20;

    if(myAge>=18){
        console.log("You are eligible to vote");
    }

    // If-Else Statement
    if (myAge >= 18) {
        console.log("You are an adult.");
    } else {
        console.log("You are a minor.");
    }

     //if else if statement
    let marks: number =2;
    let grades: string;

    if (marks >= 90 && marks <= 100) {
        grades = "A";
    } else if (marks >= 80 && marks <= 89) {
        grades = "B";
    } else if (marks >= 70 && marks <= 79) {
        grades = "C";
    } else if (marks >= 60 && marks <= 69) {
        grades = "D";
    } else if(marks >= 0 && marks <= 59){ 
        grades = "F";
    }else{
        grades = "Invalid marks";
    }

    console.log(`Your grade is ${grades}`);

    // Switch Statement
    let day: number = 3;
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
}
