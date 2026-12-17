/*Given a string s consisting of words and spaces, return the length of the last word in the string.
Example 1:
Input: s = "Hello World"
Output: 5
*/

let givenString ="Hello World"
let printOutput = givenString.slice(1,6);
console.log(printOutput.length)


/*Example 2:
Input: s = " fly me to the moon "
Output: 4 */

let str = " fly me to the moon "
console.log(str.length)
let storvalue = str.trim(" ").slice(-14, -10)
console.log(storvalue.length)

//example 3
function isAnagram(first, second) {
    if (first.length !== second.length) return false;

    return first.split("").sort().join("") === second.split("").sort().join("");
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("hello", "world"));   // false