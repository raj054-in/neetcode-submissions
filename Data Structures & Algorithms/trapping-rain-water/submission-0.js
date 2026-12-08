class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        const len=height.length 
        let l = 0
        let r = len-1
        let maxLh=height[l]
        let maxRh=height[r]
        let water=0 
        while (l<r){
            if (maxLh<maxRh){
                l++
                maxLh=Math.max(maxLh,height[l])
                water+=maxLh-height[l]
            }else{
                r--
                maxRh=Math.max(maxRh,height[r])
                water+=maxRh-height[r]
            }


        }

        return water
        



    }
}
