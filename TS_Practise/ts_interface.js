var product1 = {
    id: 1,
    name: "Laptop",
    price: 1000,
    description: "A high performance laptop",
    display: function () {
        console.log("Product ID: " + this.id);
        console.log("Product Name: " + this.name);
        console.log("Product Price: " + this.price);
        if (this.description) {
            console.log("Product Description: " + this.description);
        }
    }
};
product1.display();
var addi;
var sub;
addi = function (x, y) {
    console.log(x + y);
};
sub = function (x, y) {
    return x - y;
};
var myArray3 = ["Hello", "World", "TypeScript"];
var studentScores = {};
studentScores["Alice"] = 85;
studentScores["Bob"] = 92;
for (var item in studentScores) {
    console.log(item + ": " + studentScores[item]);
}
var myCar = {
    make: "Toyota",
    model: "Camry",
    year: 2020,
    seats: 5,
    led: true,
    color: "Red",
    sunroof: false
};
