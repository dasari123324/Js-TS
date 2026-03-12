//Find the Minimum Denominations for a given Amount . The input array is an array of notes

// function minDenomination(arr,a)
// {
//     let totalCount = 0;
//     let notes = []
//     for (let i = 0; i<arr.length; i++)
//     {
//         let notecount = 0;
//         while(a >= arr[i])
//         {
//             a = a - arr[i]
//             totalCount++;
//             notecount++;
//         }
//         if(notecount>0)
//         {
//             notes.push(`${notecount} * ${arr[i]}`)
//         }
//     }

//     console.log(`Output : Total number of notes — ${totalCount} [ ${notes.join(",")} ]`);
// }

// minDenomination([500,100,50,20,10,5,2,1], 576)

// ------------------------

function minDenomination(arr,a)
{
    let totalCount = 0;
    let notes = []
    for(let i=0;i<arr.length;i++){

        let count = Math.floor(a / arr[i])

        if(count>0){

            totalCount += count
            a = a % arr[i]

            notes.push(`${count} * ${arr[i]}`)
        }

    }

    console.log(`Output : Total number of notes — ${totalCount} [ ${notes.join(",")} ]`);
}

minDenomination([500,100,50,20,10,5,2,1], 57600)

// - ---------------------------

function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);

    dp[0] = 0;

    for (let i = 1; i <= amount; i++) {
        for (let coin of coins) {
            if (coin <= i) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }

    return dp[amount] === Infinity ? -1 : dp[amount];
}

console.log(coinChange([1],2))