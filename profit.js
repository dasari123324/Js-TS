//Find the Maximum Profit of stock trading. The below array is the trading values of a particular stock in each hour.

function maxProfit(arr)
{
    let MinPrice = arr[0];
    let MaxProfit = 0;

    for (let i = 0; i<arr.length;i++)
    {
        if (arr[i]<MinPrice)
        {
            MinPrice = arr[i]
        }

        let profit = arr[i] - MinPrice
        if(profit > MaxProfit)
        {
            MaxProfit = profit
        }
    }

    console.log(`Maximum Profit is ${MaxProfit} & Minimum Price is ${MinPrice}`)
}

maxProfit([ 100, 180, 260, 310, 40, 535, 695 ])