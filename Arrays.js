let marks = Array(6) // Create array of size 6
marks = new Array(23,12,45,98,80,79) // This is one way of creating an array

// another way of creating is below
let scores = [1,2,3,4,5,6]
console.log(marks[1]) // returns 12 - index starts from 0
marks[3] = 78; //we can change the values inside the array like this
console.log(marks)
console.log(marks.length); // gives length of the array - starts from 1
marks.push(100) // adds 100 at the end of the array
marks.pop() // removes the last value in the array
marks.unshift(99) // add 99 at the beginning of the array
console.log(marks)
console.log(marks.indexOf(45)) // gives the index of the value 45 in the array, if the value is not present it returns -1
console.log(marks.includes(140)) // checks if the value is present in the array or not - returns true / false
console.log(marks.slice(2,7)) // slices the array from index 2 to index 6 (7-1) and returns a new array with those values
var sum = 0;
var sum1 = 0;
for(let i = 0; i<marks.length;i++) // prints the marks in the array one by one using for loop
{
    sum = sum + marks[i] // calculates the sum of the marks in the array
    sum1+= marks[i] // another way of writing sum = sum + marks[i]
    console.log(marks[i])
}
console.log("Sum of marks is " + sum)
console.log("Sum of marks is " + sum1)

// Reduce - To be used when there is an iterate and update values, then use reduce
console.log(marks.reduce((Summation,Mark)=>Summation+Mark,0)) // reduce takes a function and an initial value, the function takes two parameters - the first one is the accumulator (summation) and the second one is the current value (Mark), 
// it applies the function to each element in the array and returns a single value (sum of marks in this case)

// Filter - To be used when we want to filter arrays based on any condition
console.log(marks.filter(Mark=>Mark>50)) // filter takes a function and returns a new array with the elements that satisfy the condition in the function (marks greater than 50 in this case)
console.log(scores.filter(score=>score%2==0)) // filter the even numbers from the scores array

// Map - To be used when we want to apply a function to each element in the array and return a new array with the results
console.log(scores.map(score=>score*2))

// Filter - FIlters the elements which matches a condition
// Map - Applies a function to each element in the array
// Reduce - Summing or tying up all values together

let arr = scores.filter(score=>score%2==0).map(score=>score*3).reduce((sum,score)=>sum+score,0);
console.log(arr)

// The above is the example of chaining of array methods, we can chain multiple array methods together to 
// perform complex operations on the array in a single line of code. 
// In this example, we are filtering the even numbers from the scores array, then multiplying each even number by 3, and finally summing all the multiplied values together to get a single value (arr).

// Sorting of arrays
// String array sorting
let names = ["Santosh","Dasari","Anil","Kumar"]
console.log(names.sort()) // sorts the names in alphabetical order
console.log(names.reverse()) // reverses the order of the names in the array
// if we use this method on numbers it will sort them in lexicographical order (as strings) and not in numerical order

// Number array sorting
let numbers = [23,12,45,98,80,79,1,2,3,4,5,6]
console.log(numbers.sort()); // sorts the numbers in lexicographical order (as strings) and not in numerical order
// This shouldnt be used for integers. To sort numbers we can use the below method

// Sort ascending - bubble sort in recursive method
console.log(numbers.sort((a,b)=>a-b)) // sorts the numbers in ascending order
// Sort descending
console.log(numbers.sort((a,b)=>b-a)) // sorts the numbers in descending order 
