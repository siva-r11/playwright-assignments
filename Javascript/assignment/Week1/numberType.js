function numberType(number) {
    let result;
    
    if (number > 0) {
        result = "Positive";
    } else if (number < 0) {
        result = "Negative";
    } else {
        result = "Zero";
    }
    
    return result;
}

console.log("20 is:", numberType(20));
console.log("-5 is:", numberType(-5));
console.log("0 is:", numberType(0));