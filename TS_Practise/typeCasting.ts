// Converting string to int
let qwertyy: number = parseInt(prompt("enter a number"));
console.log(qwertyy+3)

let input = prompt("Enter a number"); // here we are handling the null case of the prompt function, because it can return null if the user cancels the prompt or does not enter anything.

if (input !== null) {
    let qwertyyy: number = parseInt(input);
    console.log(qwertyyy + 3);
}

// Converting int to string
let arr:string[] = ["apple", "banana", "cherry"];
console.log(arr.toString())

let mybool:boolean = true;
console.log(mybool.toString())

// object casting

interface Employee{
    id:number;
}

let e1:Employee;
let e2 = {id:1, name:"John"}; // this is an object literal with extra property 'name' 
// which is not defined in the Employee interface.

e1 = e2; // this is allowed because TypeScript uses structural typing, which means that the type of an object is 
// determined by its structure rather than its name.

e2 = e1; // this is also allowed because e1 has the same structure as e2, even though it does not have the 'name' property.
