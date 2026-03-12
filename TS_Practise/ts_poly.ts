// Polymorphism - the ability of an object to take on many forms. 
// It allows us to use a single interface to represent different types of objects. 
// In TypeScript, we can achieve polymorphism through method overriding and interfaces.

class StaffMember{
    public firstName:string;
    public lastName:string;
    public designation:string;

    public print():void{
        console.log("Employee Details:")
    }
}

class Manager extends StaffMember
{
    constructor(firstName:string, lastName:string, designation:string)
    {
        super();
        this.firstName = firstName;
        this.lastName = lastName;
        this.designation = designation;
    }

    public print():void
    {
        super.print(); // calling the print method of the parent class
        console.log(`Name: ${this.firstName} ${this.lastName}, Designation: ${this.designation}`);
    }
}

class Developer extends StaffMember
{
    constructor(firstName:string, lastName:string, designation:string)
    {
        super();
        this.firstName = firstName;
        this.lastName = lastName;
        this.designation = designation;
    }

    public print():void
    {
        super.print(); // calling the print method of the parent class
        console.log(`Name: ${this.firstName} ${this.lastName}, Designation: ${this.designation}`);
    }
}

class lead extends StaffMember
{
    constructor(firstName:string, lastName:string, designation:string)
    {
        super();
        this.firstName = firstName;
        this.lastName = lastName;
        this.designation = designation;
    }

    public print():void
    {
        super.print(); // calling the print method of the parent class
        console.log(`Name: ${this.firstName} ${this.lastName}, Designation: ${this.designation}`);
    }
}

let employees:StaffMember[] = new Array(new Manager("Santosh", "Kumar", "Manager"), new Developer("John", "Doe", "Developer"), new lead("Jane", "Smith", "Lead"));
for (let employee of employees)
{
    employee.print(); // Output: Employee Details: Name: Santosh Kumar, Designation: Manager
}