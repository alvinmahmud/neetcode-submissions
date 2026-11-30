class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = [];
        const ops = '+-*/';

        for (const c of tokens) {
            if (!ops.includes(c)) {
                stack.push(c);
            } else {
                const b = parseInt(stack.pop());
                const a = parseInt(stack.pop());

                if (c === '+') stack.push((a + b));
                if (c === '*') stack.push((a * b));
                if (c === '-') stack.push((a - b));
                if (c === '/') stack.push(Math.trunc(a / b));
            }
        }

        return stack[0];
    }
}
