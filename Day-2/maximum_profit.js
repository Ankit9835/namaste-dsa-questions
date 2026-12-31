/*
STORY:
Imagine you want to buy a toy when it is cheap and sell it later when it is
expensive. You can buy only before you sell.

PSEUDOCODE:

1. Remember the first price as the cheapest price seen so far.
2. Start the best profit at 0.
3. Visit every price from left to right.
4. For the current price:
   a. Imagine selling today.
   b. Calculate profit = current price - cheapest price.
   c. If this profit is bigger than the best profit, remember it.
   d. If today's price is cheaper than the remembered cheapest price,
      remember today's price as the new cheapest price.
5. Return the best profit.

Child-friendly memory trick:
   min = the cheapest toy price found until now.
   max = the biggest amount of money earned until now.

Example: [2, 3, 4, 5, 6, 7]
   Buy at 2, sell at 7 -> profit is 7 - 2 = 5.
   No other pair earns more than 5, so return 5.

Important:
   The price list is read from left to right. This makes sure we always buy
   first and sell later.
*/
function maxProfit(prices){
    if(prices.length === 0) return 0

    let min = prices[0]
    let max=0

    for(let i=0;i<prices.length;i++){
        if(prices[i]-min > max){
            max = prices[i] - min
        }
        if(prices[i] < min){
            min = prices[i]
        }
    }

    return max
}

console.log(maxProfit([2,3,4,5,6,7]))
