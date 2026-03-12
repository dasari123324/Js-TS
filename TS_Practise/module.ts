// export default is used to export a single function, class, or variable from a module. 
// It allows you to import the default export without using curly braces and gives you the flexibility to name 
// it whatever you want during import.

export function add(x:number,y:number):number
{
    return x + y;
}

export function sub(x:number,y:number):number
{
    return x - y;
}

export class Calculator
{
    add(x:number,y:number):number
{
    return x + y;
}

    sub(x:number,y:number):number
{
    return x - y;
}
}

export default class Calculator12
{
    add(x:number,y:number):number
{
    return x + y;
}

    sub(x:number,y:number):number
{
    return x - y;
}
}

//export {add, sub}; // we can export multiple functions or variables from a module using the export keyword.

