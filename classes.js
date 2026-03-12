export class Person // class is a blueprint for creating objects and it defines the properties and methods that the objects created using the class will have
{
    constructor(name, lastname, age, city) // constructor can be used to instantiate the object with the properties and values when we create an object using the class
    {
        this.name = name // this keyword is used to refer to the current object and it is used to assign the values to the properties of the object
        this.lastname = lastname
        this.age = age
        this.city = city
    }

    DoB = "12/01/1995"

    get location()
    {
        return this.city
    }

    fullname()
    {
        console.log(this.name + " " + this.lastname) // method to print the full name of the person object
    }
}

// let person = new Person("Santosh", "Dasari", 30)
// let person1 = new Person("Priyanka", "Dasari", 32, "Hdyerabad")
// let person2 = new Person("Priyanka", "Dasari", 32, "India","New York")
// console.log(person.name) // accessing the name property of the person object
// console.log(person.location) // accessing the location property of the person object using getter method
// console.log(person.fullname())  // calling the fullname method of the person object to print the full name
// console.log(person1.DoB) // DoB value will be same for any object using this class as it is defined outside the constructor
// // and it is not a property of the object but a property of the class itself, 
// // so it will be shared among all the objects created using this class
// console.log(person.DoB)
// console.log(person2.location)