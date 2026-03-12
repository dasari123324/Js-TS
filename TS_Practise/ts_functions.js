function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Santosh"));
function add(num1, num2) {
    return num1 + num2;
}
console.log(add(10, 20));
function display(id, name, age, role) {
    if (role === void 0) { role = "Admin"; }
    console.log("ID: " + id);
    console.log("Name: " + name);
    if (age !== undefined) {
        console.log("Age: " + age);
    }
    console.log("Role: " + role);
}
display(1, "Santosh");
display(2, "John", 30);
display(3, "Alice", 25, "User");
function calci(fun) {
    console.log("Result: " + fun(10, 20));
}
calci(add);
function calculator() {
    function subtract(num1, num2) {
        return num1 - num2;
    }
    return subtract;
}
var subtractFunction = calculator();
console.log(subtractFunction(90, 80));
// or
console.log(calculator()(50, 30));
var product = function () {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    var result = 1;
    for (var i = 0; i < nums.length; i++) {
        console.log(nums[i]);
        result *= nums[i];
    }
    return result;
};
console.log(product(2, 3, 4, 5, 6, 7));
var greet1 = function () {
    return "Hello, World!";
};
console.log(greet1());
var greet2 = function (name) {
    return "Hello, " + name + "!";
};
console.log(greet2("Santosh"));
var myArray = [];
for (var i = 0; i < 5; i++) {
    myArray.push(function () { return i; });
}
console.log(myArray[1]()); // 5
for (var i = 0; i < 5; i++) {
    console.log(myArray[i]());
}
