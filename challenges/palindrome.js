let str = "Nurses run";
str = str.toLowerCase().replace(/ /g,"");

function checkPalindrome(str) {
    let reversedStr = "";
    for (let i = 0; i < str.length; i++) {
        reversedStr = str[i] + reversedStr;
    }
    if (str === reversedStr){
        return `${str} is a palindrome.`;
    } else {
        return `${str} is not a palindrome.`;
    }
}

const res = checkPalindrome(str);
console.log(res);
