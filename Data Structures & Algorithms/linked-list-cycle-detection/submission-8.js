/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {
            let tort =head 
            let hare =head
        while(hare!==null && hare.next!==null ){
            
            tort=tort.next
            hare=hare.next.next
            if(hare ==tort){
                return true
            }

        }
        return false 
    }
}
