var Student = /** @class */ (function () {
    function Student() {
        this.grade = "A"; // property cannot be changed as it is readonly
    }
    return Student;
}());
var student1 = new Student();
student1.name = "John";
student1.rollNumber = 101; // Error: Cannot assign to 'rollNumber' because it is a read-only property.
student1.grade = "B"; // Error: Cannot assign to 'grade' because it is a read-only property.
student1.grade;
console.log("".concat(student1.name, " has got a grade of ").concat(student1.grade)); // Output: John has got a grade of A
// Emcapsulation - Binding the data and code together, only allowing access to the data through methods. 
// It helps in hiding the internal details of an object and only exposing a public interface. 
// This is achieved using access modifiers like public, private, and protected.
var Employee = /** @class */ (function () {
    function Employee() {
    }
    Object.defineProperty(Employee.prototype, "name", {
        get: function () {
            return this._name;
        },
        set: function (name) {
            this._name = name;
        },
        enumerable: false,
        configurable: true
    });
    return Employee;
}());
var emp1 = new Employee();
emp1._salary = 10000; // Error: Property '_name' is private and only accessible within class 'Employee'.
// So we need to use the getter and setter methods to access the private property.
emp1.name = "Alice"; // using setter method to set the name
console.log(emp1.name); // using getter method to get the name, Output: Alice
