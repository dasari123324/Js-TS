console.log("Hello World");

// to execute the file in terminal use - node js1.js

let a = 18;
let b = 19.87;
let c = "Santosh Dasari"
let d = true;
console.log(a)
// To check the datatype
console.log(typeof(a))  //number
console.log(typeof(b))  // number
console.log(typeof(c))  // string
console.log(typeof(d)) // boolean
console.log(!d) // false (Not operator can be used for boolean)

// null - If we assign null value to the valiable
// undefined - if we do not assign any value to the variable

let e;
let f = null;
console.log(e) // undefined
console.log(f) // null

// arithmetic operators
let g = a+b
console.log(g)

/* Var -
Scope is global if declared globally
Scope is local if declared inside a function
Scope is global if declared inside a block (if, for, while) - var does not have block scope "{}" and only function scoped
reassigning and redeclaring both are possible 
*/ 

/* Let -
Scope is global if declared globally
Scope is local if declared inside a function
Scope is local if declared inside a block (if, for, while) - let has block scope "{}"
reassigning is allowed with let but redclaring is not
*/

/* Const - 
Scope is similar to Let
reassiging and redeclaring both are not possible 
*/


