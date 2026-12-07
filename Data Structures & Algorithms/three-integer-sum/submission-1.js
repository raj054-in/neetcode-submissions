class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let sorted =nums.sort((a,b)=> a-b)
        let ans= []
        const len= nums.length

        for(let i=0;i <len ; i++){
            let l = i+1 
            let r = len-1 
            if (sorted [ i]==sorted[i-1]){
                continue
            }

            while (l<r){
                let sum =sorted[i]+sorted[l]+sorted[r]

                if (sum<0){
                    l++
                }else if(sum>0){
                    r--
                }else {
                    ans.push([sorted[i], sorted[l],sorted[r]])
                    l++
                    r--
                    while (l<r&&sorted[l]==sorted[l-1]){
                        l++
                    }
                }


            }
            
        }
        return ans
    }
}
