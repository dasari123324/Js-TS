// arithmetic operators
var a = 10;
var b = 5;
console.log("Addition: " + (a + b));
console.log("Subtraction: " + (a - b));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (a / b));
console.log("Modulus: " + (a % b));
// Assignment Operators
var c = 10;
c += 5; // c = c + 5
console.log("After += 5: " + c);
console.log(c -= 3); // c = c - 3
console.log(c *= 2); // c = c * 2
console.log(c /= 4); // c = c / 4
console.log(c %= 3); // c = c % 3
// Comparison Operators
var x = 10;
var y = 20;
console.log("x == y: " + (x == y));
console.log("x != y: " + (x != y));
console.log("x > y: " + (x > y));
console.log("x < y: " + (x < y));
console.log("x >= y: " + (x >= y));
console.log("x <= y: " + (x <= y));
console.log(x === 10);
console.log(x === 30);
// logical operators
var p = true;
var q = false;
console.log("p && q: " + (p && q));
console.log("p || q: " + (p || q));
console.log("!p: " + (!p));
// Ternery Operators
var age = 25;
var result = (age >= 18) ? "Adult" : "Minor";
console.log(result);
