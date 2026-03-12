/* any type goes between 2 forward slashes //
string - match(/\w{4,10}/) - checks if the given string matches this regex
Regular expression is a combination of Meta characters and quantifiers

Meta characters - 
\w - Alpha numerice values and _ (underscore)
\d - Digits
\s - White space characters
\W - Non word characters
\D - Non digit characters
\S - Non white space characters
[A-Z]  - Upper case letters
[a-z]  - Lower case letters
[0-9]  - Digits
? - 0 or 1
+ - more than 1 occurence
* - 0 or more occurence
\^ - starts with
$ - ends with
(?=.*[A-Z]) - at least one upper case letter

Quantifiers are used to specify how many times a character or group of characters should be matched.
{n} - exactly n times
{m,n} - at least m and at most n times
{m,} - at least m times
*/

let cell:string = "9876543210";
let re:any = /[0-9]{10}/
if(cell.match(re))
{
    console.log("Valid cell number");
}
else
{
    console.log("Invalid cell number");
}

let pass:string = "Abc@1234";
//let regex: any = /(?=.*[A-Z])(?=.\W)\w{4,10}/
let regex:any = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W).{8,12}$/


if(pass.match(regex))
{
    console.log("Valid password");
}
else
{
    console.log("Invalid password");
}



