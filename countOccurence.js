// Count occurrence of 3 between two numbers

function countOccurrence(start,end,digit)
{
    let count = 0;
    for(let i = start; i <= end; i++)
    {
        let num = i;
        while (num > 0)
        {
            if (num % 10 == digit)
            {
                count++;
            }

            num = Math.floor(num / 10);
        }
    }
    
}

countOccurrence(30,35,3)