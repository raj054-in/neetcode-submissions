class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let len1 = s1.length
        let len2= s2.length
        let hashMap1=new Map()
        for(let char of s1){
            if(hashMap1.has(char)){
                hashMap1.set(char,hashMap1.get(char)+1)
            }
            else{
                hashMap1.set(char,1)
            }
        }
        let l=0 
        let r=len1
       
        while(r<=len2){
            let sliced=s2.slice(l,r)
            let count2=new Map()
            for (let char of sliced){
                 if(count2.has(char)){
                count2.set(char,count2.get(char)+1)
            }
            else{
                count2.set(char,1)
            }
            }
            let match=true
            for(const [key,value] of count2){
                if(hashMap1.get(key)!=value){
                    match=false
                    break
                }
            }
            if (match) return true
            l++
            r++
        }
        return false

    }
}
