class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const stack = [];
        let res = new Array(temperatures.length).fill(0);

        for (let i = 0; i < temperatures.length; i++) {
            while (stack.length > 0 && stack[stack.length - 1][0] < temperatures[i]) {
                const diff = stack.pop();
                res[diff[1]] = i - diff[1];
            }

            stack.push([temperatures[i], i]);
        }

        return res;
    }
}
