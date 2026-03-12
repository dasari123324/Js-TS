// Object is a collection of properties 
// Object literal syntax
let person = { 
    name: "John",
    lastname: 'Dasari', // name is key and John is property
    age: 30,  // age is key and 30 is property
    city: "New York", // city is key and New York is property
    fullname: function()
    {
        console.log(this.name + " " + this.lastname) // method to print the full name of the person object
    }
}

person.fullname()  // calling the fullname method of the person object to print the full name
console.log(person.name) // accessing the name property of the person object
console.log(person['name']) // accessing the name property using bracket notation

person.name = "Jane" // updating the name property of the person object
person.gender = 'Male' // adding a property to the person object

console.log(person) // printing the updated person object
console.log('gender' in person) // check if the property exists in the object

for (let key in person)
{
    console.log(person[key]) // iterating through the properties of the person object and printing their values
}