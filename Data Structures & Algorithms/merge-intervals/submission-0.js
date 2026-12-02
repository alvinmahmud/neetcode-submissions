class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a, b) => a[0] - b[0]);

        const merged = [];
        let l = 0, r = 1;

        while (l < intervals.length) {
            let start = intervals[l][0];
            let end = intervals[l][1];

            while (r < intervals.length && intervals[r][0] <= end) {
                end = Math.max(end, intervals[r][1]);
                r++;
            }

            merged.push([start, end]);

            l = r;
            r++;
        }

        return merged;
    }
}
