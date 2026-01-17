/*
Type Coercion
 - +
 - -
 - "" - 2
 - false - true
*/
let a = "10";
let b = 20;
let c = true;

console.log(a + b)
console.log(+a + b)

console.log(a - b)
console.log(+a - b)
console.log(-a - b)

console.log(a + b + c)
console.log(+a + b + c)

console.log("" + b)
console.log("" + c )
console.log("" + +a)

console.log(40 - -a)



/*
 Assignment Operators
*/

let d = 10;

d = 20
d = d + 20
d += 100;  //d = d + 100
console.log(d);