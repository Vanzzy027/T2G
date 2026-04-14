export const unionDemo = () => {
    console.log("=== Union and Intersection Types Demo ===");
    //union and intersection types

    let value: string | number;
    value = "Hello";
    console.log("Union Type with string:", value);
    value = 42;
    console.log("Union Type with number:", value);

    // value = true; // Error: Type 'boolean' is not assignable to type 'string | number'

  


};


const intersectionDemo = () => {
    //intersection and type alias
    //  explain type alias with example
    type Person = {
        name: string;
        age: number;
    };
    type Employee = {
        employeeId: number;
        department: string;
    };
    type EmployeeDetails = Person & Employee;

    const employeeDetails: EmployeeDetails = {
        name: "Alice",
        age: 30,
        employeeId: 1234,
        department: "HR"
    };


    console.log("Intersection Type:", employeeDetails);

    type User = { username: string; email: string }
    type Admin = { permissions: string[] }

    type SuperUser = User & Admin;


    let adminUser: SuperUser = {
        username: "denis",
        email: "denis@gmail.com",
        permissions: ["create", "update", "delete"]
    }

    console.log(adminUser)



};  

export default intersectionDemo;