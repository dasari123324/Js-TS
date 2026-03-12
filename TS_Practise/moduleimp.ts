import {add,sub as diff} from "./module";
import Calculator12,{ Calculator as cal } from "./module";
// if default is used for exporting a function, no need to import them using flower brackets example - add here

console.log(add(10,20));
console.log(diff(10,20));

var calc = new cal();
console.log(calc.add(11,20));
console.log(calc.sub(11,20));

var calci = new Calculator12();
console.log(calci.add(11,20));
console.log(calci.sub(11,20));

