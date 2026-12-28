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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    MergeLists(l1,l2){
      
        let D=new ListNode()
        let temp=D
        while(l1!==null &&l2!==null){
            
            if(l1.val<l2.val){
                temp.next=l1
                l1=l1.next
            }else{
                temp.next=l2
                l2=l2.next
            }
            temp=temp.next
        }
        if(l1==null){
            temp.next=l2
        }else{
            temp.next=l1
        }
        return D.next

    }
    mergeKLists(lists) {
        
        if (lists.length==0){
            return null
        }
        if( lists.length==1){
          return lists[0]
        }
        
        while(lists.length>1){
            let MergedList=[]
            for (let i=0;i<lists.length;i+=2){
                let l1=lists[i]
                let l2=(i+1<lists.length)?lists[i+1]:null
                MergedList.push(this.MergeLists(l1,l2))
            }
            lists=MergedList
        }
        return lists[0]
        
       
    }
}
