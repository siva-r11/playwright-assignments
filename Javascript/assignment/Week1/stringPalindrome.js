function palindrome(compName) {
    const reverseCompName = compName.split("").reverse().join("");
    return compName === reverseCompName;
}

console.log(palindrome("Learing Playwright"));
