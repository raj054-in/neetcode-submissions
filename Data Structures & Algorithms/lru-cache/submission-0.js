
class ListNode{
    constructor(key,value,prev=null,next=null){
        this.key=key
        this.value=value
        this.prev=prev
        this.next=next
    }
}

class LRUCache {
    /**
     * @param {number} capacity
     * 
     */
    constructor(capacity) {
        this.capacity=capacity
        this.Map =new Map()
        this.left=new ListNode(0,0)
        this.right=new ListNode(0,0)
        this.left.next=this.right
        this.right.prev=this.left
    }

    /**
     * @param {number} key
     * @return {number}
     */
    
    remove(node){
        let left=node.prev
        let right=node.next
        left.next=right
        right.prev=left

    }
    add_right(node){
        let left =this.right.prev
        let right=this.right
        node.prev=left
        left.next=node
        node.next=right
        right.prev=node

    }
    get(key) {
        let node=this.Map.get(key)
        if(node){
            this.remove(node)
            this.add_right(node)
            return node.value
        }else{
            return -1
        }
        
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        let node =this.Map.get(key)
        if(node){
            this.Map.delete(key)
            this.remove(node)
            let updatedNode=new ListNode(key,value)
            this.Map.set(key,updatedNode)
            this.add_right(updatedNode)
        }else{
            let newNode=new ListNode(key,value)
            this.Map.set(key,newNode)
            this.add_right(newNode)
        }
        if (this.Map.size>this.capacity){
            this.Map.delete(this.left.next.key)
            this.remove(this.left.next)
        }
        
    }
}
