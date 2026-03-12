let day = 'tuesday '

// length of string
console.log(day.length); // Space is also considered as a character

// To get a substring out of the string
console.log(day.slice(0,5)) // slice(startIndex, endIndex) - returns the substring from startIndex to endIndex-1

// Access any character of the string
console.log(day[1]) // returns 'u' - index starts from 0

// To convert the string to uppercase
console.log(day.toUpperCase()) // returns 'TUESDAY'

// To convert the string to lowercase
console.log(day.toLowerCase()) // returns 'tuesday'

//  To remove the spaces from the string
console.log(day.trim()) // returns 'tuesday' - removes the spaces from the beginning and end of the string

// To Split the string into an array of substrings based on a separator
let splitstr = day.split('s') // returns ['tue', 'day '] - splits the string at every occurrence of 's' and returns an array of substrings
console.log(splitstr)
console.log(splitstr[1])

// To check if the string includes a certain substring
console.log(day.includes('day')) // returns true - checks if the string includes 'day' or not

// To convert a string to Int
let num = "123"
console.log(parseInt(num)) // returns 123 - converts the string to an integer
let date = '23'
let nextdate = '27'
let diff = parseInt(nextdate) - parseInt(date) // returns 4 - converts the strings to integers and then subtracts them
console.log(diff);

// To convert INT to STRING
let number = 123
console.log(number.toString()) // returns '123' - converts the integer to a string

// concatenation of strings
let str1 = "Hello"
let str2 = "World"
let newquote = day + "is a good day and a holiday" // returns 'tuesday is a good day' - concatenates the string with another string
console.log(newquote)
console.log(str1 + " " + str2) // returns 'Hello World' - concatenates the two strings with a space in between

// Index of a substring in a string
console.log(day.indexOf('day')) // returns 3 - returns the index of the first occurrence of 'day' in the string, if not found it returns -1
let val = newquote.indexOf("day",5)
console.log(val) // returns 17 - returns the index of the first occurrence of 'day' in the string starting from index 5, if not found it returns -1 

// to count the number of times "day" occurs in the string
let count = 0;
let index = newquote.indexOf("day");
while(index !== -1)
{
    count++;
    index = newquote.indexOf("day",index+1) // to find the next occurrence of "day" in the string starting from the index after the current occurrence
}
console.log(count) // returns 2 - counts the number of times "day" occurs in the string
