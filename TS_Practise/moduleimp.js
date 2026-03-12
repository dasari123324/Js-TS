"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var module_1 = require("./module");
var module_2 = require("./module");
// if default is used for exporting a function, no need to import them using flower brackets example - add here
console.log((0, module_1.default)(10, 20));
console.log((0, module_1.sub)(10, 20));
var calc = new module_2.Calculator();
console.log(calc.add(11, 20));
console.log(calc.sub(11, 20));
