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
     * @return {void}
     */
    reorderList(head) {
        let l =head
        let r=head.next
        while(r!=null && r.next!==null){
            l=l.next
            r=r.next.next
        }
        let curr=l.next 
        l.next=null
        let prev =null 
        
        while(curr!=null){
            let temp =curr.next
            curr.next=prev
            prev= curr
            curr =temp 
        }
        let first =head
        let second=prev
        while(second!=null){
        const temp1=first.next
        const temp2=second.next
            first.next=second
            second.next=temp1
            first=temp1
            second=temp2  
        }


    }
}
