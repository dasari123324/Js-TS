/* Flow control are of 3 types
-- Selection - if-else / switch
-- Iteration - loops while / for / do-while
-- Transfer - break / continue / return
*/
var x = 10;
var y = 20;
var z = 30;
if (x > y && x > z) {
    console.log(x + " is the largest number");
}
else if (y > x && y > z) {
    console.log(y + " is the largest number");
}
else {
    console.log(z + " is the largest number");
}
var w = 1;
switch (w) {
    case 1:
        {
            console.log("Case 1");
            break;
        }
    case 2:
        {
            console.log("Case 2");
            break;
        }
    default:
        {
            console.log("Default case");
        }
}
var q = 1;
while (q <= 5) {
    console.log(q);
    q++;
}
