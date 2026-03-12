interface product{
    id: number;
    name: string;
    price: number;
    description?: string; // optional property
    display(): void; // method signature
}

var product1:product = { // subscriber of the interface
    id:1,
    name:"Laptop",
    price: 1000,
    description: "A high performance laptop",
    display(): void {
        console.log("Product ID: " + this.id);
        console.log("Product Name: " + this.name);
        console.log("Product Price: " + this.price);
        if(this.description)
        {
            console.log("Product Description: " + this.description);
        }
    }
}

product1.display();

// we cannot change the datat types nor the keys as they are already described in interface
// After compiling the ts file to js file we can see that the interface is not present in the js file as it is only used 
// for type checking during development and does not exist at runtime.

interface Add {
    (x:number,y:number):void
}
interface Sub {
    (x:number,y:number):number
}

var addi:Add;
var sub:Sub;

addi = function (x:number,y:number):void 
// we cannot change the data types of the parameters as they are already defined in the interface and we cannot change the return type as well as it is defined as void in the interface.
// But we can change the return type to any or number as void means that the function does not return anything but we can return something if we want to.
{
    console.log(x+y);
}

sub = function (x:number,y:number):number 
{ 
    return x-y;
}

// number indexed array interface
interface StringArray {
    [index: number]: string; // index signature
}

var myArray3: StringArray = ["Hello", "World", "TypeScript"]; 

// string indexed array interface

interface StringDictionary {
    [key: string]: number; // index signature
}

var studentScores: StringDictionary = { }
studentScores["Alice"] = 85;
studentScores["Bob"] = 92;

for (var item in studentScores)
{
    console.log(item + ": " + studentScores[item]);
}


// extending interfaces

interface Interior {
    seats: number;
    led:boolean
}

interface Exterior {
    color: string;
    sunroof: boolean;
}

interface Car extends Interior,Exterior {
    make:string;
    model:string;
    year:number
}  

var myCar:Car = {
    make: "Toyota",
    model: "Camry",
    year: 2020,
    seats: 5,
    led: true,
    color: "Red",
    sunroof: false
}

