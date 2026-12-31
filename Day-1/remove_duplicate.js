/*
PSEUDOCODE: Remove duplicates from a sorted array in-place

1. If the array is empty, return 0.
2. Keep the first number as unique.
3. Set writePointer = 0.
   - It points to the index of the last unique number.
   - Everything from index 0 to writePointer is the unique part.
4. Start readPointer = 1 and scan to the end.
   - readPointer checks every number in the original array.
   - If nums[readPointer] is greater than nums[writePointer],
     it is a new unique number because the array is sorted.
   - Move writePointer one step forward and copy the new number there.
5. Return writePointer + 1, which is the number of unique values.

Pointer memory trick:
   readPointer  = "Which number am I checking?"
   writePointer = "Where should the next unique number be written?"

Example:
   [0, 1, 1, 2, 2, 4]
    W  R       -> 1 is new, so move W and keep 1
    W     R    -> duplicate, so only move R
   The unique values are always at nums[0 ... writePointer].
*/
function removeDuplicate(nums){
    if(nums.length === 0) return 0

    let x=0
    for(let i=1;i<nums.length;i++){
        if(nums[i] > nums[x]){
            x=x+1
            nums[x] = nums[i]
        }
    }
    return x + 1
}

function getUniqueNumbers(nums){
    const uniqueNums = nums.slice()
    const uniqueCount = removeDuplicate(uniqueNums)
    return uniqueNums.slice(0, uniqueCount)
}

const numbers = [0,1,1,2,2,4,5,5,6]

console.log(removeDuplicate(numbers.slice())) // 6
console.log(getUniqueNumbers(numbers))         // [0, 1, 2, 4, 5, 6]
