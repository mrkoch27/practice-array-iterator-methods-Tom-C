//Task 1

let fruits = ["apple", "banana", "cherry"];

fruits.push("orange");

let firstFruits = fruits.shift();

fruits.splice(0, 0, "grape");

console.log("Final Fruits", fruits);

//Task 2

let colors = ["red", "blue", "green", "blue", "yellow"];

colors.includes("blue");

colors.indexOf("blue");

colors.lastIndexOf("blue");

let results = [
    colors.includes("blue"),
    colors.indexOf("blue"),
    colors.lastIndexOf("blue")
]

console.log(results);

//Task 3

let teamA = ["Alice", "Bob"]
let teamB = ["Charlie", "Diana"]

allTeams = teamA.concat(teamB);

allTeams.push("Eve");

console.log(allTeams);

//Task 4

let numbers = [10, 20, 30, 40, 50];

middleNumbers = numbers.slice(1,3);

numbers.splice(3,3, 60);
numbers.splice(4,4, 70);

console.log(middleNumbers);
console.log(numbers);

//Task 5

let scores = [85, 70, 95, 60, 75];

scores.sort((a, b) => a - b);

finalScores = scores.sort((a, b) => b - a);

console.log(finalScores);