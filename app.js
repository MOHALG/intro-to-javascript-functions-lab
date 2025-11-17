// function printBanner(text) {
//   console.log('========================');
//   console.log(text);
//   console.log('========================');
// }

// printBanner('We can make this banner say anything!');

// Prints:
// ========================
// We can make this banner say anything!
// ========================

function isAdult(num) {
  if (num >= 18) {
    return "Adult";
  } else {
    return "Minor";
  }
}

console.log(isAdult(18)); // Output: Adult


function isCharAVowel(char) {
  if ((char === "a" || char === "e" || char === "i" || char === "o" || char === "u")){
    return("true");
} else {
  return("false")

}
}

console.log(isCharAVowel("m"));
console.log(isCharAVowel("a"));

function generateEmail(x,y){
  return (x+ "@" +y) 
}

console.log(generateEmail("moh.al","hotmail.com"))

function greetUser(user, time){
  return time+ "" +user;

}

console.log(greetUser("sam !","Good Morning"))

function maxOfThree(x,y,z){
  if (x >= y && x >z){
    return x;
  } else {
    if (y>=x && y>z){
      return y;
    } else {
      return z;
    }
  }

    }
console.log(maxOfThree(10,20,5))

function calculateTip(bill,tip){
  return bill * (tip/100)

}

console.log(calculateTip(50.20))