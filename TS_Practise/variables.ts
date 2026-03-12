var x:number = 10;
console.log(x)

var s1:string = "Hello";
var s2:string = "World";

console.log(s1 + " " + s2);

var bool: boolean = true;
//var bool2:boolean = "santosh"
console.log(!bool);

 var a1: any = {
    productId:1,
    productName:"Laptop"
 }
 console.log(a1)

 // Homogeneous array -  all elements are of same type

 var frameworksArray: Array <string> = ["Angular", "React", "Vue"];
 console.log(frameworksArray)
 console.log(frameworksArray.length)
 console.log(frameworksArray[1])

 var[x1, x2, x3] = frameworksArray; // destructuring assignment
    console.log(x1)
    console.log(x2)
    console.log(x3)

 // Heterogeneous array -  all elements are of different type

 var arr3 = ["Angular", 10, true];
    console.log(arr3)

var numArray2: number[] = [1, 2, 3, 4, 5];
console.log(numArray2.toString())
console.log(numArray2.join("-"))
console.log(numArray2.slice(0,3))
numArray2.splice(2,2,10,11) // splice(startIndex, deleteCount, item1, item2, ...) item1 and item2 are added to the array
console.log(numArray2.toString())