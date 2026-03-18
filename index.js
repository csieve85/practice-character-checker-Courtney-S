const readlineSync = require("readline-sync");

let userWord = readlineSync.question("Enter a word: ");
let indexNumber = readlineSync.questionInt("Enter an index number: ");

let character = userWord[indexNumber];

console.log("The character at that index is: " + character);
