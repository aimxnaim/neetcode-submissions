class NumMatrix {
    /**
     * @param {number[][]} matrix
     */

    matrix: number[][]
    constructor(matrix: number[][]) {
        // create 2D Prefix Sum
        this.matrix = matrix;
        let up = 0;
        let left = 0;
        let adj = 0;
        // my formula:
        // prefix(i,j) = prefix(i,j-1) + prefix(i-1,j) − prefix(i-1,j-1) + arr(i,j)
        for (let i = 0; i < matrix.length; i++) { // first row
            for (let j = 0; j < matrix[0].length; j++) { // first column
                up = i > 0 ? this.matrix[i - 1][j] : 0
                left = j > 0 ? this.matrix[i][j - 1] : 0
                adj = (i > 0 && j > 0) ? this.matrix[i - 1][j - 1] : 0
                this.matrix[i][j] = up + left - adj + matrix[i][j]
            }
        }

        // console.log(this.matrix[0].length)
        // console.log(this.matrix[0])
        console.log(this.matrix)
    }

    /**
     * @param {number} row1
     * @param {number} col1
     * @param {number} row2
     * @param {number} col2
     * @return {number}
     */
    sumRegion(row1: number, col1: number, row2: number, col2: number): number {
        let up = row1 > 0 ? this.matrix[row1 - 1][col2] : 0;
        let left = col1 > 0 ? this.matrix[row2][col1 - 1] : 0
        let adj = (row1 > 0 && col1 > 0) ? this.matrix[row1 - 1][col1 - 1] : 0
        let B = up - adj
        return this.matrix[row2][col2] - left - B
    }
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */
