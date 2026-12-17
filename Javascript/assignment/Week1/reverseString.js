function reverseString (cName) {
 let reverse ="";
 for(let i=cName.length-1; i>=0; i--){
    reverse += cName[i];
 }   
console.log(reverse);

}
reverseString("testleaf")