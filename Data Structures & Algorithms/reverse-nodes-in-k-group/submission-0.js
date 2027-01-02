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
     * @param {number} k
     * @return {ListNode}
     */
    reverseKGroup(head, k) {
        let dummy= new ListNode(0,head)
        let prevKgroup=dummy
        while (true){
            let kthNode=this.getKNode(prevKgroup,k)
            if(kthNode==null){
                break
            }
            let nextKgroup=kthNode.next
            let prev =nextKgroup
            let curr=prevKgroup.next
            while(curr!=nextKgroup){
                let temp=curr.next
                curr.next=prev
                prev=curr 
                curr=temp
            }
            const temp =prevKgroup.next
            prevKgroup.next=kthNode
            prevKgroup=temp
        }
        return dummy.next

    }
    getKNode(node,k){
        let temp=node
        let i=0
        while(temp!=null && i<k ){
            temp=temp.next
            i++
        }
        return temp
    
    }
}
