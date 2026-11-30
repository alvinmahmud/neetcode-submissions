class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let longest = 0;
        if (s.length === 0) return 0;

        const letters = new Map();

        let l = 0, r = 0;

        while (r < s.length) {
            letters.set(s[r], (letters.get(s[r]) || 0) + 1);

            while (l <= r && letters.get(s[r]) > 1) {
                letters.set(s[l], (letters.get(s[l])) - 1);
                l++;
            }

            longest = Math.max(longest, r - l + 1);
            r++;
        }

        return longest;
    }
}
