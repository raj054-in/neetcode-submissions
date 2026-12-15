class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let l=0
        let r=matrix.length-1

        while (l<=r){
            let m =Math.floor((l+r)/2)
            if(target<matrix[m].at(-1)){
                r=m-1
            }else if (target>matrix[m].at(-1)){
                l=m+1
            }else{
                l=m
                break
            }
        }
      
        if (l === matrix.length) return false;
        let l2=0
        let r2=matrix[l].length-1
        while (l2<=r2){
            let m =Math.floor((l2+r2)/2)
            if(target<matrix[l][m]){
                r2=m-1
            }else if (target>matrix[l][m]){
                l2=m+1
            }else{
                return true
            }
        }
        return false
    }
}
