/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {TreeNode}
     */
    invertTree(root) {
        if(root!=null){
            this.invertTree(root.left)
            this.invertTree(root.right)
            this.swap(root)
        }
        return root
        
    }
    swap(parent){   
        let temp=parent.left
        parent.left=parent.right
        parent.right=temp
    }
}
