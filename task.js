// let num = 3;

// // Solution One
// console.log(num + num); // 6

// // Solution Two
// console.log(num * true + num); // 6

// // Soultion Three
// console.log(num * num - num); // 6

// // Soultion Four
// console.log(num - false + num); // 6

// // Solution Five
// console.log(num / num + num**true + true + true); // 6

// // Solution Six
// console.log(num + "ABC".length); // 6







// let num = "10";

// // Solution One
// console.log(+num + +num); // 20

// // Solution Two
// console.log(+num * "AB".length); // 20

// // Solution Three
// console.log(true * +num + +num); // 20

// // Solution Four
// console.log(+num + true * +num); // 20


let a = "100";
let b = 20;
let c = true;


// Solution One
console.log(+a + b + c); // 121

// Solution Two
console.log(+a + b*"A".length + c); // 121

// Solution Three
console.log(false + +a + b + c - false); // 121

// Solution Four
console.log(true*c + +a*c + b); // 121