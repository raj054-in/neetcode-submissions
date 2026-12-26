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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        let start1=l1
        let start2=l2
        let D3=new ListNode(0)
        let temp=D3
        let car =0
        while(start1 !==null &&start2!==null){
            let ans= start1.val+start2.val+car
            let val=ans%10
            car=Math.floor(ans/10)
            let newNode=new ListNode(val)
            temp.next=newNode
            temp=newNode
            start1=start1.next
            start2=start2.next    
        }
        if(start1==null){
            while(start2!=null){
            let ans=start2.val+car
            let val=ans%10
            car=Math.floor(ans/10)
            let newNode=new ListNode(val)
            temp.next=newNode
            temp=newNode
            start2=start2.next   

            }

        }else {
            while(start1!=null){
            let ans=start1.val+car
            let val=ans%10
            car=Math.floor(ans/10)
            let newNode=new ListNode(val)
            temp.next=newNode
            temp=newNode
            start1=start1.next 
        }
        }
        if (car>0){
            let newN=new ListNode(car)
            temp.next=newN
        }
        return D3.next

    }
}
