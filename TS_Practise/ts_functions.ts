function greet(name:string):string
{
    return "Hello, " + name + "!";
}

console.log(greet("Santosh"));

function add(num1:number , num2:number):number
{
    return num1 + num2;
}

console.log(add(10,20))

function display (id:number, name:string, age?:number, role:string = "Admin"):void
{
    console.log("ID: " + id);
    console.log("Name: " + name);
    if(age !== undefined)
    {
        console.log("Age: " + age);
    }
    console.log("Role: " + role);
}

display(1, "Santosh");
display(2, "John", 30);
display(3, "Alice", 25, "User");

function calci(fun:any):void
{
    console.log("Result: " + fun(10, 20));
}

calci(add);

function calculator():any{
    function subtract (num1: number, num2: number): number {
        return num1 - num2;
    } 
    return subtract;
}

const subtractFunction = calculator();
console.log(subtractFunction(90, 80));
// or
console.log(calculator()(50, 30));

var product = function (...nums:number[]) // This way we can add any number of arguments to the function and it will return the product of all the numbers.
{
    var result = 1;
    for (var i = 0; i<nums.length; i++)
    {
        console.log(nums[i]);
        result *= nums[i];
    }
    return result;
}

console.log(product(2,3,4,5,6,7));

let greet1 = ():string => { //arrow function with no parameters and returning a string.
    return "Hello, World!";
}
console.log(greet1());

let greet2 = (name:string):string => { //arrow function with one parameter and returning a string.
    return "Hello, " + name + "!";
}
console.log(greet2("Santosh"));

var myArray:Array<any> = []

for (var i = 0; i< 5 ; i++)
{
    myArray.push(():number => { return i })
}

console.log(myArray[1]()); // 5

for (var i = 0; i< 5 ; i++)
    {
        console.log(myArray[i]())
    }