// Count Occurrence of a Character in a String

function charOccurence(str1,char)
{
    let count = 0;
    for(let i = 0; i < str1.length; i++)
    {
        if (str1[i].toLowerCase() == char.toLowerCase())
        {
            count++;
        }
    }
    
    console.log(`The Occurence of ${char} in the string is ${count}`)
}

charOccurence("Hello World","o")
charOccurence("programming",'M')
