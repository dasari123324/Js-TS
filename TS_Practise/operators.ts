// arithmetic operators
var a: number = 10;
var b: number = 5;

console.log("Addition: " + (a + b));
console.log("Subtraction: " + (a - b));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (a / b));
console.log("Modulus: " + (a % b));

// Assignment Operators
var c: number = 10;
c += 5; // c = c + 5
console.log("After += 5: " + c);
console.log (c-= 3) // c = c - 3
console.log (c *= 2) // c = c * 2
console.log (c /= 4) // c = c / 4
console.log (c %= 3) // c = c % 3

// Comparison Operators
var x: number = 10;
var y: number = 20;

console.log("x == y: " + (x == y));
console.log("x != y: " + (x != y));
console.log("x > y: " + (x > y));
console.log("x < y: " + (x < y));
console.log("x >= y: " + (x >= y));
console.log("x <= y: " + (x <= y));
console.log(x===10)
console.log(x===30)

// logical operators

var p: boolean = true;
var q: boolean = false;

console.log("p && q: " + (p && q));
console.log("p || q: " + (p || q));
console.log("!p: " + (!p));

// Ternery Operators

var age: number = 25;
var result: string = (age >= 18) ? "Adult" : "Minor";
console.log(result);

