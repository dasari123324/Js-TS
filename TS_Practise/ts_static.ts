class Cheque
{
    static bankName: string = "HDFC"; // static - property belongs to the class and not to the instance of the class. 
    // It can be accessed using the class name and not using the instance of the class.
    branch: string;
    customerName: string;
    accNo: number;
    routinghNo: number;

    display():void
    {
        console.log("Bank Name: " + Cheque.bankName); // we can access the static property using the class name, Output: HDFC
        console.log("Branch: " + this.branch);
        console.log("Customer Name: " + this.customerName);
        console.log("Account Number: " + this.accNo);
        console.log("Routing Number: " + this.routinghNo);
    }
}

var cheque1 = new Cheque();
cheque1.bankName = "SBI"; // Error: Cannot assign to 'bankName' because it is a read-only property.
Cheque.bankName = "SBI"; // we can access the static property using the class name, Output: SBI
console.log(Cheque.bankName); // Output: SBI

// we cannot access the static property using the instance of the class, Output: undefined but we can use functions 
// to access the static property using the instance of the class. example - display function in the Cheque class.

cheque1.display();

class Calculator
{
    static sum (num1:number, num2:number):number
    {
        return num1 + num2;
    }

    static sub (num1:number, num2:number):number
    {
        return num1 + num2;
    }

}

// if we use static - we can directly call them using the class instead of creating an instance of the class.

console.log()Calculator.sum(10, 20); // Output: 30
console.log()Calculator.sub(10, 20); // Output: 30



