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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let dummy =new ListNode(0)
        dummy.next=head
        let slow =dummy
        let fast =dummy 
        let i=1
        while (i<=n+1){
            fast=fast.next
            i++
        }
        while(fast!==null ){
            slow=slow.next
            fast=fast.next
        }
        let temp=slow
        let del =temp.next
        temp.next =del.next
        del.next=null
        return dummy.next
    }
}
