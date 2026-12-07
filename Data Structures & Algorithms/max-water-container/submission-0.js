class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let len = heights.length 
        let l=0
        let r= len -1 
        let area =0
        while (l<r){
           let sum = (r-l)*Math.min(heights[l],heights[r])
           if (sum >area){
            area=sum
           }
           if (heights[l]<heights[r]){
            l++
           }else {
            r--
           }
        }

        return area 


    }
}
