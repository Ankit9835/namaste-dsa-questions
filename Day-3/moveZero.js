/*
PSEUDOCODE: Move all zeros to the end

Imagine the array is a row of boxes. We want all the real numbers at the
front and all the empty boxes (zeros) at the back.

1. Set writePointer = 0.
2. Look at every number using readPointer.
3. If the number is not zero:
   - Put it in the box at writePointer.
   - Move writePointer one step forward.
4. When all numbers have been checked, fill every remaining box with zero.
5. Return the array.

Child-friendly memory trick:
   readPointer  = the finger looking at each number.
   writePointer = the empty place where the next non-zero number goes.

Example: [0, 1, 0, 3, 12]
   Keep 1 -> [1, ...]
   Keep 3 -> [1, 3, ...]
   Keep 12 -> [1, 3, 12, ...]
   Fill the leftover places with 0 -> [1, 3, 12, 0, 0]

Why does this work?
   First we collect all non-zero numbers in order. Then everything left over
   must be zero, so we fill the remaining positions with zero.
*/
function moveZero(nums){
    let x=0
    for(let i=0;i<nums.length;i++){
        if(nums[i] !== 0){
            nums[x] = nums[i]
            x++
        }
    }

    for(let i=x; i<nums.length; i++){
        nums[i] = 0
    }

    return nums
}

console.log(moveZero([0, 1, 0, 3, 12])) // [1, 3, 12, 0, 0]
