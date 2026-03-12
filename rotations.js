// Check if the Two Strings are Rotations of each other

function areRotation(str1,str2)
{
    if(str1.length !== str2.length)
    {
        console.log("The Strings are NOT Rotations of each other")
        return;
    }

    let temp = str1 + str2;
    return temp.indexOf(str2) !== -1;
}

const string1 = "ABCD";
const string2 = "CDAB";

console.log(areRotation(string1, string2));
