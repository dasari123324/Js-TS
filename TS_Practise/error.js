/*
Without proper error handling - there might be
- Abnormal Termination
- Unfriendly message
- Improper shutdown of resources

This can be done by using a try-catch block
*/
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed");
    }
    return a / b;
}
console.log(divide(10, 2));
try // try block is used to wrap the code that might throw an error. If an error occurs within the try block, 
 
// the control is immediately transferred to the catch block.
{
    console.log(divide(10, 3));
}
catch (error) // catch block is used to handle the error thrown in the try block. It takes an error object as a parameter, 
 
// which contains information about the error that occurred. The catch block can be used to log the error, 
// display a user-friendly message, or perform any necessary cleanup.
{
    console.log("can not divide by zero");
}
finally // finally block is used to execute code that must run regardless of whether an error occurred or not. 
 
//  It is typically used for cleanup operations, such as closing database connections or releasing resources. 
// The code in the finally block will always execute, even if an error is thrown and caught in the catch block.
{
    console.log("This block will always execute");
}
console.log(divide(100, 10));
/*
Syntax Error - invalid syntax, missing brackets or quotations
Range Error - Numeric input goes out of range
Reference Error - Try to access a variable that is not defined in the current scope
Type Error - Incorrect Data type error
URI Error - Invalid arguments to the encode and decode URI
*/
function randomGenertor() {
    var randomNumber = Math.random();
    if (randomNumber > 0.5) {
        throw new TypeError("Random Type error");
    }
    else {
        throw new RangeError("Random Range error");
    }
}
try {
    randomGenertor();
}
catch (error) {
    if (error instanceof TypeError) {
        console.log("Caught a TypeError: " + error.message);
    }
    else if (error instanceof RangeError) {
        console.log("Caught a RangeError: " + error.message);
    }
    else {
        console.log("Caught an unexpected error: " + error.message);
    }
}
// Custom Error Demo
var CustomError = /** @class */ (function (_super) {
    __extends(CustomError, _super);
    function CustomError(message) {
        var _this = _super.call(this, message) || this;
        _this.name = "CustomError";
        return _this;
    }
    return CustomError;
}(Error));
function riskyFunction() {
    throw new CustomError("This is a custom error");
}
try {
    riskyFunction();
}
catch (error) {
    if (error instanceof CustomError) {
        console.log("Caught a CustomError: " + error.message);
    }
}
