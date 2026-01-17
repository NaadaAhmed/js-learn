/*
 Comparison Operators
 - == Equal
 - != Not Equal

 - === Identical
 - !== Not Identical

 - > Larger Than
 - >= Larger Than Or Equal

 - < Smaller Than 
 - <= Smaller Than Or Equal
*/

console.log(10 == "10"); // Compare Value Only
console.log(-100 == "-100"); // Compare Value Only
console.log(10 != "10"); // Compare Value Only

console.log(10 === "10"); // Compare Value + Type
console.log(10 !== "10"); // Compare Value + Type
console.log(10 !== 10); // Compare Value + Type


console.log("Nada" === "Ahmed");
console.log(typeof"Nada" === typeof"Ahmed");
console.log(typeof"Nada" !== typeof"Ahmed");
console.log(typeof"Nada" == typeof"Ahmed");





/*
 Logical Operators
 - ! Not
 - && And
 - || Or
*/

console.log(true);
console.log(!true);

console.log(10 == 10 && 20 > 5 && 30 <= 35);
console.log(10 !== 10 && 20 > 5 && 30 == 35);

console.log(10 == 10 || 20 > 5 || 30 <= 35);
console.log(10 !== 10 || 20 > 5 || 30 == 35);
console.log(10 !== 10 || 20 == 5 || 30 == 35);



/*
 Task
*/

console.log(100 == "100"); // true
console.log(100 != 1000); // true
console.log(110 > 100 > 10 < 20); // true
console.log(-10 == "-10"); // true
console.log(typeof -50 == typeof +"-40"); // true
console.log(typeof 10 == typeof -"-40"); // true
console.log(! "10" == ! 10); // true
console.log(! 20 !== ! false); // true



/*
Task 2
*/

let num1 = 10;
let num2 = 20;

console.log(num1 < num2); // true
console.log(num2 > num1); // true
console.log(num1 != num2); // true
console.log(typeof num1 === typeof num2); // true
console.log(! false); // true
console.log(num2 !== num1); // true




/*
Task 3
*/

let a = 20;
let b = 30;
let c = 10;

console.log(a < b && a > c || a > b); // true
console.log(a < b > a < c); // true
console.log(!(a > b) && !(a > b) && !(a < c) && !(a < c)); // true



/*
 If Conditions
 - If
 - Else If
 - Else
  if (condition) {
  // Block of Code
  }
  Nested If
*/

let price = 100;
let discount = false;
let discountAmount = 30;
let country = "Egypt";
let student = true;

if (discount === true){
    price -= discountAmount; 
} else if (country === "Egypt"){
 if (student === true){
    price -= discountAmount + 30
 } else {
    price -= discountAmount + 10 
 }
} else if (country === "Syria"){
    price -= 50
}else {
    price -= 10
}

console.log(price);


/*
Conditional (Ternary) Operator
*/

let theName = "nada";
let theGender = "Female";
let theAge = 30;

if (theGender === "male"){
    console.log("Mr");
}else {
    console.log("Mrs");
}

// Condition ? If True : If False

theGender === "Male" ? console.log("Mr") : console.log("Mrs");

let result = theGender === "Male" ? "Mr" : "Mrs";

document.write(result);

console.log(theGender === "Male" ? "Mr" : "Mrs");

console.log(`Hello ${theGender === "Male" ? "Mr" : "Mrs"} ${theName}`);

theAge < 20
 ? console.log(20) 
 : theAge > 20 && theAge < 60
 ? console.log("20 to 60") 
 : theAge > 60 
 ? console.log("Larger Than 60") 
 : console.log("Unknown");



/*
 Logical Or ||
 -- Null + Undefined + Any Falsy Value
 Nullish Coalescing Operator ??
 -- Null + Undefined 
*/


let sillry = 0
console.log(`The sillry Is ${sillry || 200}`);
console.log(`The sillry Is ${sillry ?? 200}`);
