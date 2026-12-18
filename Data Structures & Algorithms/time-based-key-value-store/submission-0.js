class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
       if (!this.keyStore.has(key)){
        this.keyStore.set(key, [])
       }
       this.keyStore.get(key).push({value, timestamp})
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        const values= this.keyStore.get(key)
        if (!values){
            return ""
        }
        let l=0 
        let r=values.length-1
        let result=""
        while(l<=r){
            let m =Math.floor((l+r)/2)
            if(values[m].timestamp==timestamp){
                return values[m].value
            }
            if(values[m].timestamp <timestamp){
                result = values[m].value
                l=m+1

            }else{
                r=m-1
            }
            
        }
        return result

    }
}