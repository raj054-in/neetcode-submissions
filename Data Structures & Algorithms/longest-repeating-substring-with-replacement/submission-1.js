class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const len = s.length 
        let hashMap=new Map()
        let l =0,r=0
        let res=0
        for (r ;r<len ;r++){
            let c=s[r]
            hashMap.set(c,(hashMap.get(c)||0)+1)
            let rep =r-l+1-Math.max(...hashMap.values())
            if(rep<=k){
                res=Math.max(res,r-l+1)
            }
            else{
                hashMap.set(s[l], hashMap.get(s[l]) - 1);
                l++
            }

        }
        return res
    }
}
