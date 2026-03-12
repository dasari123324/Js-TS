/* 
Decorator - a special kind of declaration that can be attached to a class declaration, 
method, accessor, property, or parameter. Decorators use the form @expression, where expression must evaluate to a function that will be called at runtime with information about the decorated declaration.

A Decorator is a special function that:
🔥 Modifies or enhances a class, method, property, or parameter at design time.
Something like - Wrapping extra behavior around something

Decorator Evaulation 
- Parameter Decorators. followed by PaymentMethodChangeEvent, or Property Decorators are 
applied for each instance member
- Parameter Decorators followed by PaymentMethodChangeEvent, or propertyu decorators are applied for each static members
- parameter decorators are applied for the constructor
- class decorator are applied for the class 
*/

function classDecorator(constrcutor:Function)
{
    console.log("Class decorator called");
    console.log(constrcutor);
    constrcutor.prototype.price = 1000
}

@classDecorator
class Product
{
    constructor(id:number)
    {

    }
}

let p = new Product(1);
console.log((p as any).price); // to access the price property added by the class decorator