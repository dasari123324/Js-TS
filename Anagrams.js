// Program to find if the two strings are Anagrams.

let a = "Silent"
let b = "listen"


if(a.length != b.length)
{
    console.log("Length is not equal, So cannot be Anagrams")
}

if(a.toLowerCase().split('').sort().join('') === b.toLowerCase().split('').sort().join(''))
{
    console.log("The given words are Anagrams")
}
else
{
    console.log("length is equal but not anagrams")
}

// ------------------------------------------------------

function AreAnagrams(c,d){

    if (c.length != d.length)
    {
        console.log("Length is not equal, So cannot be Anagrams")
    }
    else
    {
        if (c.toLowerCase().split('').sort().join('') === d.toLowerCase().split('').sort().join(''))
        {
            console.log("The given words are Anagrams")
        }
        else
        {
            console.log("length is equal but not anagrams")
        }
    }
}

AreAnagrams("Triangle","Integral")