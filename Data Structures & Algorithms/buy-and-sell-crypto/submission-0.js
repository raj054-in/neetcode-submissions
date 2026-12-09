class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        const len =prices.length
        let l =0 
        let r =1
        let profit = 0
        while(r<len){
            if (prices[r]<=prices[l]){
                l=r
                r+=1
            }else{
                let prof = prices[r]-prices[l]
                profit=Math.max(prof ,profit)
                r++
            }
        }
        return profit
    }
}
