// block of code wrapped inside a function, which can be called and executed whenever required

function add(a,b)
{
    return a+b;
}

console.log(add(5,10)) 

// Functions donot have name and called anonymous functions, - function expression
// we can assign them to a variable and call them using that variable name

let SumOfIntegers = function(a,b)
{
    return a+b;
}
console.log(SumOfIntegers(2,3))

//----------OR-----------------

let SumOfNumbers = (a,b)=>a+b // Arrow function - another way of writing functions in a shorter way, -- function expression
// it is an anonymous function and can be assigned to a variable

console.log(SumOfNumbers(4,5))