"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calculator = void 0;
exports.default = add;
exports.sub = sub;
function add(x, y) {
    return x + y;
}
function sub(x, y) {
    return x - y;
}
var Calculator = /** @class */ (function () {
    function Calculator() {
    }
    Calculator.prototype.add = function (x, y) {
        return x + y;
    };
    Calculator.prototype.sub = function (x, y) {
        return x - y;
    };
    return Calculator;
}());
exports.Calculator = Calculator;
//export {add, sub}; // we can export multiple functions or variables from a module using the export keyword.
