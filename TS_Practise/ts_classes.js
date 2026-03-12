/* Classes are blue prints for objects.
   They encapsulate data and functions that operate on that data into a single unit.
   Classes are just like interfaces which provide a set of rules and also provide implementation for the methods
   and define properties as well.
   They are not a compile time thing like interfaces but they are a runtime thing as they are
   converted to JavaScript functions and objects. */
/* Constructor - A constructor is a special method that is called when an instance of a class is created.
    It is used to initialize the properties of the class.
    this.keyword is used to refer to the current instance of the class.
    this.keyword a;ways refers to the current object it is being called on.
    It is used to access the properties and methods of the class.
 */
var AirlinePassenger = /** @class */ (function () {
    function AirlinePassenger(firstName, lastName, frequentFlyerNumber) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.frequentFlyerNumber = frequentFlyerNumber;
    }
    AirlinePassenger.prototype.display = function () {
        console.log("First Name: " + this.firstName);
        console.log("Last Name: " + this.lastName);
        console.log("Frequent Flyer Number: " + this.frequentFlyerNumber);
    };
    return AirlinePassenger;
}());
var passenger1 = new AirlinePassenger("Santosh", "Kumar", 12345);
console.log(passenger1.firstName + " " + passenger1.lastName + " " + passenger1.frequentFlyerNumber);
var passenger2 = new AirlinePassenger("John", "Doe", 54321);
passenger2.display();
for (var item in passenger2) {
    if (item !== "display") // we cannot access the display method as it is a function and we are only interested in the properties of the class.
     {
        console.log(item);
        console.log(passenger2[item]);
    }
}
// OR 
for (var item in passenger2) {
    if (passenger2[item] instanceof Function) {
        continue;
    }
    else {
        console.log(item);
        console.log(passenger2[item]);
    }
}
var FlightDetails = /** @class */ (function () {
    function FlightDetails(flightNumber, departure, arrival) {
        this.flightNumber = flightNumber;
        this.departure = departure;
        this.arrival = arrival;
    }
    FlightDetails.prototype.displayFlightDetails = function () {
        console.log("Flight Number: " + this.flightNumber);
        console.log("Departure: " + this.departure);
        console.log("Arrival: " + this.arrival);
    };
    return FlightDetails;
}());
var flight1 = new FlightDetails(123, "Hyd", "Boston");
flight1.displayFlightDetails();
