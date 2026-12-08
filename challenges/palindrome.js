const str = "Aba baba";
remov

function checkPalindrome(str) {
    let reveresedStr = "";
    for (let i = 0; i < str.length; i++) {
        reveresedStr = str[i] + reveresedStr;
    }
    if (str.toLowerCase() === reveresedStr.toLowerCase()){
        return `${str} is a palindrome.`;
    } else {
        return `${str} is not a palindrome.`;
    }
}

const res = checkPalindrome(str);
console.log(res);
