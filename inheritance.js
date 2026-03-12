/* Inheritance is a fundamental concept in object-oriented programming that allows one class (called a child or subclass) 
 to inherit properties and behaviors from another class (called a parent or superclass). This promotes code reusability 
 and establishes a natural hierarchical relationship between classes In JavaScript, 
 we can achieve inheritance using the `extends` keyword. 
 The child class can override methods of the parent class to provide specific implementations or add new methods and p
 roperties to enhance functionality. */

import { Person } from "./classes.js";

class Animal extends Person // Animal class is inheriting the properties and methods of the Person class using the extends keyword

{
    // PArent and CHild constructors should be same
    constructor (name, lastname, age, city)
    {
        // call parent class constructor using super keyword to initialize the properties of the parent class in the child class
        super(name, lastname, age, city) // super keyword is used to call the constructor of the parent class and it should be called before using the this keyword in the child class constructor

    }

    get location() //overriding the location getter method of the parent class to provide a specific implementation for the Animal class
    {
        return "BlueCross"
    }

    set age(value)
    {
        if (value < 0)
        {
            console.log("Age cannot be negative")
        }
        else
        {
            this._age = value // using a different property name to avoid infinite loop as we are using the same property name as the parent class
        }
    }

} 

let ABC = new Animal("a","b",20,"c") // creating an object of the Animal class which is inheriting the properties and methods of the Person class
ABC.fullname()
console.log(ABC.location)
ABC.age = -5 // trying to set a negative age value to test the setter method of the Animal class
console.log(ABC._age) // accessing the age property of the Animal class to check if the setter method is working correctly