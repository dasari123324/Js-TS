// Extract all Integers from a String

function extractIntegers(str)
{
    let result = '';
    for(let i = 0; i<str.length;i++)
    {
        if (str[i] >= 0 && str[i] <=9)
        {
            result = result + str[i]
        }
    }

    console.log(result)
}

extractIntegers("abc123def456ghi789")