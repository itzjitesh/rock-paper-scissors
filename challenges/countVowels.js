const vowels = ["a", "e", "i", "o", "u"];
const str = "John WalkereAA";

function countVowels () {
    let vowelCount = 0;
    for (let i = 0; i < str.length - 1; i++) {
        if (vowels.includes(str[i])) {
            vowelCount++;
        }
    }
    return vowelCount;
}
const result = countVowels();
console.log(result);

function getTicketPrice(age) {
    let price;
    if (age < 5) {
        price = 0;
    } else if (5 <= age && age <= 18 ) {
        price = 100;
    } else if (18 <= age) {
        price = 250;
    } else  {
        return null ?? undefined ?? "Invalid age";
    }
    return price;
}

function formatPrice(paise) {
    return `₹ +${(paise/100)}`;
}
