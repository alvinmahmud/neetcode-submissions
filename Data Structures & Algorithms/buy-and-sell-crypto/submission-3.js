class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let l = 0, r = 1;
        let maxProfit = 0;

        while (r < prices.length) {
            let cur = prices[r] - prices[l];
            maxProfit = Math.max(maxProfit, cur);

            if (prices[l] > prices[r]) {
                l = r;
            }

            r++;
        }

        return maxProfit;
    }
}
