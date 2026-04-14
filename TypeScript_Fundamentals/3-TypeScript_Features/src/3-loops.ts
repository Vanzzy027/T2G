export const loopDemo = () => {
    console.log("=== Loops Demo ===");

      // for(initialization; condition; statement){
    //     //Block of statements 
    //    }

    // For Loop
    for (let i = 1; i <= 5; i++) {
        console.log(`For Loop Iteration: ${i}`);
    }

     //for loop with array
    let products:string[] = ["TV","Mobile","Laptop","Tablet"];

    for(let i = 0; i<products.length;i++){
        console.log(`Product ${i+1}: ${products[i]}`);
    }

    // While Loop
    let j = 1;
    while (j <= 5) {
        console.log(`While Loop Iteration: ${j}`);
        j++;
    }

    //real world example of while loop
    let balance:number = 1000;
    let withdrawAmount:number = 200;

    while (balance >= withdrawAmount) {
        balance -= withdrawAmount;
        console.log(`Withdrew ${withdrawAmount}. New balance: ${balance}`);
    }
    console.log("Insufficient balance to withdraw.");



    // Do-While Loop
    let k = 1;
    do {
        console.log(`Do-While Loop Iteration: ${k}`);
        k++;
    } while (k <= 5);

    //real world example of do-while loop
    let attempts:number = 0;
    const maxAttempts:number = 3;
    let isAuthenticated:boolean = false;

    do {
        attempts++;
        console.log(`Attempt ${attempts}: Trying to authenticate...`);
    } while (attempts < maxAttempts && !isAuthenticated);   
    if (!isAuthenticated) {
        console.log("Max attempts reached. Authentication failed.");
    }
};
