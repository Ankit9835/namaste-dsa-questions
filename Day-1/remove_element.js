/*
PSEUDOCODE: Remove every occurrence of one value from an array

1. Set writePointer = 0.
2. Start readPointer = 0 and visit every element.
3. If nums[readPointer] is NOT the value to remove:
   - Copy nums[readPointer] to nums[writePointer].
   - Move writePointer forward by 1.
4. If the value matches, skip it. Only readPointer moves forward.
5. Return writePointer. It is the count of elements that remain.

Pointer memory trick:
   readPointer  = "Which element am I checking?"
   writePointer = "Where should the next kept element go?"

Example: [1, 2, 3, 4, 5], remove 2
   read 1 -> keep it at write position 0
   read 2 -> skip it
   read 3 -> write it at position 1
   read 4 -> write it at position 2
   read 5 -> write it at position 3
   The valid result is nums[0 ... writePointer - 1].
*/
function removeElements(nums, value){
    let x=0
    for(let i=0;i<nums.length;i++){
        if(nums[i] !== value){
            nums[x] = nums[i]
            x=x+1
        }
    }
    return x
}

// Returns the remaining values instead of only returning their count.
function getRemainingElements(nums, value){
    const remainingNums = nums.slice()
    const remainingCount = removeElements(remainingNums, value)
    return remainingNums.slice(0, remainingCount)
}

const numbers = [1,2,3,4,5]

console.log(removeElements(numbers.slice(), 2))      // 4
console.log(getRemainingElements(numbers, 2))        // [1, 3, 4, 5]
