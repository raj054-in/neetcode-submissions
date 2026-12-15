class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
   let l =1
    let r =Math.max(...piles)
    let ans=r
    
    while(l<=r){
        let m=Math.floor((l+r)/2)
        let time=0

        for (let pile of piles){
            time+=Math.ceil(pile/m)
        }
        
        if(time<=h){
            ans=m
            r=m-1
        }else{
            l=m+1
        }
    }
   
    return ans
    }
}
