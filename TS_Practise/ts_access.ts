class Student
{
    public name:string; // public - property can be accessed from anywhere, 
    // both inside and outside the class. It is the default access modifier in TypeScript.
    public readonly rollNumber:number;
    public readonly grade:string = "A"; // property cannot be changed as it is readonly
}

var student1 = new Student();
student1.name = "John";
student1.rollNumber = 101; // Error: Cannot assign to 'rollNumber' because it is a read-only property.
student1.grade = "B"; // Error: Cannot assign to 'grade' because it is a read-only property.
student1.grade
console.log(`${student1.name} has got a grade of ${student1.grade}`); // Output: John has got a grade of A

// Emcapsulation - Binding the data and code together, only allowing access to the data through methods. 
// It helps in hiding the internal details of an object and only exposing a public interface. 
// This is achieved using access modifiers like public, private, and protected.

class Employee
{
    private _name:string; // private - property can only be accessed within the class. 
    // It cannot be accessed from outside the class.
    private _salary:number;

    get name():string{
        return this._name;
    }

    set name(name:string)
    {
        this._name = name;
    }
}

var emp1 = new Employee();
emp1._salary = 10000; // Error: Property '_name' is private and only accessible within class 'Employee'.
// So we need to use the getter and setter methods to access the private property.
emp1.name = "Alice"; // using setter method to set the name
console.log(emp1.name); // using getter method to get the name, Output: Alice
console.log(emp1.name("santosh")); // Error: emp1.name is not a function, it is a property. So we cannot call it as a function. 
// We need to use the getter method to get the name.