// Find all Repeated Characters in a String with its Count

function repeatedChars(str)
{
    let charCount={};

    for (let i = 0; i<str.length;i++)
    {
        let char = str[i]
        if(charCount[char])
        {
            charCount[char]++;
        }
        else
        {
            charCount[char] = 1;
        }
    }

    let result = '';
    let result1 = '';
    for (let char in charCount)
    {
        if (charCount[char]>=1)
        {
            result += `${char}: ${charCount[char]}\n`;
            result1 += char + charCount[char] + ',';
        }
        //result1 = result1.slice(0,-1)
    }
    console.log(result)
    console.log(result1)
}

repeatedChars("assessment")