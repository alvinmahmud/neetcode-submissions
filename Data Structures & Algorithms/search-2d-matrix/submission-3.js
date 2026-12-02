class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const rows = matrix.length;
        const cols = matrix[0].length;

        let top = 0, bot = rows - 1;

        while (top <= bot) {
            const mid = Math.floor((top + bot) / 2);

            if (target > matrix[mid][cols - 1]) {
                top = mid + 1;
            } else if (target < matrix[mid][0]) {
                bot = mid - 1;
            } else {
                break;
            }
        }

        if (top > bot) return false;

        const targetRow = Math.floor((top + bot) / 2);
        let l = 0, r = cols - 1;

        while (l <= r) {
            const m = Math.floor((l + r) / 2);

            if (target > matrix[targetRow][m]) {
                l = m + 1;
            } else if (target < matrix[targetRow][m]) {
                r = m - 1;
            } else {
                return true;
            }
        }

        return false;
    }
}
