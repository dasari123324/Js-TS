// Find the Second Smallest in an Array

let numbers = [23,121,45,98,80,79,12,21,13,41,51,16]

let smallest,secondSmallest

if (numbers[0] > numbers[1]) {
    secondSmallest = numbers[0]
    smallest = numbers[1]
}
else
{
    smallest = numbers[0]
    secondSmallest = numbers[1]
}

for (let i = 2; i< numbers.length; i++)
{
    if (numbers[i] < smallest)
    {
        secondSmallest = smallest;
        smallest = numbers[i]
    }
    else if (numbers[i] < secondSmallest && numbers[i] >= smallest)
    {
        secondSmallest = numbers[i]
    }
}

let sortedarr = numbers.sort((a,b)=>a-b)
console.log(sortedarr)
console.log(`Smallest Number is ${sortedarr[0]} & Second Smallest Number is ${sortedarr[1]} & Largest Number is ${sortedarr[sortedarr.length-1]}`)


console.log(`Smallest Number is ${smallest} & Second Smallest Number is ${secondSmallest}`)