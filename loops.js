console.log("---------------------------------")
const flag =  true;

if (flag) // If checks if the condition is true, if true it goes inside block, if false it goes to else block
{
    console.log("Condition Satisfied")
}

else{
    console.log("Condition Not Satisfied")
}
console.log("---------------------------------")

let i = 0;
while(i<10) // While loops executes untill the condition because false, goes to infinte loop if the condition is always true
{   
    i++;
    console.log(i)
}
console.log("---------------------------------")

do
{
    i++
}
while(i<10); // Do while loop executes the block of code at least once (no matter true or false) and then checks the condition, 
            // if the condition is true it executes the block of code again, if false it comes out of the loop
console.log(i)
console.log("---------------------------------")

for(let k = 1; k<=10;k++)
{       
    if(k%2 == 0 && k%5 ==0) 
    {
    console.log(k)
    }
}
console.log("---------------------------------")

// For Loop - If we know how many times a loop can repeat, we can use for
// While loop - If we do not know and we want to repeat the loop until the condition becomes false, we can use while loop