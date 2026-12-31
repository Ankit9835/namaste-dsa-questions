/*
PSEUDOCODE: Reverse a string

Important:
JavaScript strings cannot be changed one character at a time, so first
convert the string into an array of characters.

1. Convert the string into an array.
   Example: "hello" becomes ['h', 'e', 'l', 'l', 'o'].
2. Set leftPointer = 0.
3. Set rightPointer = last index of the array.
4. While leftPointer is before the middle:
   - Save the left character in a temporary variable.
   - Put the right character on the left side.
   - Put the saved character on the right side.
   - Move leftPointer forward.
   - Move rightPointer backward.
5. Join the array back into a string and return it.

Pointer memory trick:
   leftPointer  = character from the beginning
   rightPointer = character from the end
   Swap them, then move both pointers toward the middle.

Example: "hello"
   Swap h and o -> "oellh"
   Swap e and l -> "olleh"
   Stop at the middle. The string is reversed.
*/
function reverseString(s){
    const chars = s.split('')
    let len=s.length
    let halfLength = Math.floor(len/2)

    for(let i=0;i<halfLength;i++){
        // i starts from the left; len - i - 1 starts from the right.
        let temp = chars[i]
        chars[i] = chars[len-i-1]
        chars[len-i-1] = temp
    }

    return chars.join('')
}

console.log(reverseString('hello')) // olleh
