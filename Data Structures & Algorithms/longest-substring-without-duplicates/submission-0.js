class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let len = s.length 
        let hashMap=new Map()
        let l =0
        let r=0 
        let longest=0
        for ( r=0 ;r<len ;r++){
            if(hashMap.has(s[r])&& hashMap.get(s[r])>=l){
                l = hashMap.get(s[r])+1
            }
            
                hashMap.set(s[r],r)
                longest=Math.max(longest,r-l+1)
            
        }
        return longest
    }
}
