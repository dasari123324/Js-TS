function smallAndLarge(arr)
{
    if (arr.length < 2)
    {
        console.log( "Array should have atleast 2 elements");
    }

    let small = arr[0];
    let large = arr[0];

    for (let i = 0; i < arr.length; i++)
    {
        if (arr[i] < small)
        {
            small = arr[i];
        }
        if (arr[i] > large)
        {
            large = arr[i];
        }
    }

    console.log(`Smallest Number is ${small} & Largest Number is ${large}`);

    let sortedarr = arr.sort((a,b)=>b-a)
    console.log(sortedarr)
    console.log(`Smallest Number is ${sortedarr[sortedarr.length-1]} \nLargest Number is ${sortedarr[0]}`)
}

smallAndLarge([23,121,45,98,80,79,12,21,13,41,51,16])