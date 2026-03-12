// Remove Duplicate Characters from a String

function removeDuplicates(a)
{
    let unique = ''
    a = a.toLowerCase()
    for (let i = 0; i<a.length;i++)
    {
        if(!unique.includes(a[i]))
        {
            unique += a[i]
        }
    }
    console.log(unique)
}

removeDuplicates("banana")