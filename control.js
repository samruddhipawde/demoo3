
//if statement 
let age = 18;

if (age >= 18) {
    console.log("Eligible to vote");
}


//if else
let num = 5;

if (num % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}



//if else if
let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else {
    console.log("Grade C");
}



//switch case
let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid Day");
}



//ternary operator
let num2 = -5;

let result2 = (num >= 0) ? "Positive" : "Negative";

console.log(result2);


//for loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}

//while loop
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}


//do while loop
let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 5);


//break statement
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }
    console.log(i);
}


//continue statement
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
} 