var x = 10;
console.log(x);
var s1 = "Hello";
var s2 = "World";
console.log(s1 + " " + s2);
var bool = true;
//var bool2:boolean = "santosh"
console.log(!bool);
var a1 = {
    productId: 1,
    productName: "Laptop"
};
console.log(a1);
// Homogeneous array -  all elements are of same type
var frameworksArray = ["Angular", "React", "Vue"];
console.log(frameworksArray);
console.log(frameworksArray.length);
console.log(frameworksArray[1]);
var x1 = frameworksArray[0], x2 = frameworksArray[1], x3 = frameworksArray[2]; // destructuring assignment
console.log(x1);
console.log(x2);
console.log(x3);
// Heterogeneous array -  all elements are of different type
var arr3 = ["Angular", 10, true];
console.log(arr3);
var numArray2 = [1, 2, 3, 4, 5];
console.log(numArray2.toString());
console.log(numArray2.join("-"));
console.log(numArray2.slice(0, 3));
numArray2.splice(2, 2, 10, 11); // splice(startIndex, deleteCount, item1, item2, ...) item1 and item2 are added to the array
console.log(numArray2.toString());
