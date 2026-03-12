//Find the Missing Numbers in a Consecutive Sequence

function missingNumbers(arr)
{
    let missing = []
    {
        for (let i = 0; i<arr.length;i++)
        {
            let num = arr[i]
            let nextnum = arr[i+1]
            if (nextnum - num >1)
            {
                for (let j = num+1; j<nextnum; j++)
                {
                    missing.push(j)
                }
            }
        }
    }
    console.log(`Missing Numbers are : ${missing}`)
}

missingNumbers([1,2,3,4,5,17])