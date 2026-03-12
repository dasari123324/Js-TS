function doubleMe(x:number);
function doubleMe(x:string);

function doubleMe(x:any)
{
    if (x && typeof x === "number")
    {
        console.log(x*2)
    }
    else if (x && typeof x === "string")
    {
        console.log(x + x);
    }
}

doubleMe(10);
doubleMe("Hello ");
//doubleMe([1,2,3,4]); // doesnt accept as we have defined only number and string types in function overloading.