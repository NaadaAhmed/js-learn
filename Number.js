/*
 Number
 - Double Precision
 - Syntactic Sugar "-"
 - e 
 - **
 - With Decimal
 - Number + BigInt
 - Number Min Value
 - Number Max Value

*/


console.log(1000000)
console.log(1_000_000)
console.log(1e6)
console.log(1**6)
console.log(1000000.0)
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MAX_VALUE)





/*
 Number Methods
 - Two Dots To Call A Methoods
 - toString()
 - toFixed()
 - parseInt()
 - parseFloat()
 - isInteger() [ES6]
 - isNaN() [ES6]

*/
console.log((100).toString());
console.log(100..toString());

console.log(100.555555.toFixed(2));

console.log(parseInt("100"));
console.log(parseInt("100.500"));
console.log(parseFloat("100.500"));


console.log(Number.isInteger("100"));
console.log(Number.isInteger(100.500));
console.log(Number.isInteger(100));


console.log(Number.isNaN("nada" / 30));
console.log(Number.isNaN(30));






/*
 Math Object
 - round()
 - ceil()
 - floor()
 - min()
 - max()
 - pow()
 - random()
 - trunc() [Es6]
*/

console.log(Math.round(99.6));
console.log(Math.round(99.2));

console.log(Math.ceil(99.2));
console.log(Math.floor(99.9));

console.log(Math.min(100 , 200 , -100 , 99));
console.log(Math.max(100 , 200 , -100 , 99));

console.log(Math.pow(2, 4));
console.log(Math.random());
console.log(Math.trunc(99.9));







/*
task
*/


// Your Solutions
console.log(1_000_00); // 100000
console.log(100_000); // 100000
console.log(100000); // 100000
console.log(5e4 + 5e4); // 100000
console.log(Math.round(99999.9)); // 100000
console.log(Math.ceil(99999.5)); // 100000
console.log(Math.floor(100000.9)); // 100000
console.log(10**5); // 100000
console.log(Math.trunc(100000.6)); // 100000
console.log(Math.pow(10, 5)); // 100000






/*
 String Methods
 -Access With Index
 -Access With charAt()
 -length
 -trim()
 -toUpperCase()
 -toLowerCase()
 -Chain Methods
*/

let theName = " nada ";
console.log(theName);
console.log(theName[1]);
console.log(theName[4]);

console.log(theName.charAt(1));
console.log(theName.charAt(4));

console.log(theName.length);
console.log(theName.trim());

console.log(theName.toUpperCase());
console.log(theName.toLowerCase());

console.log(theName.trim().charAt(2).toUpperCase());



/*
 String Methods
 - indexOF(Value [Mand], Start [Opt] 0)
 - lastIndexOF(Value [Mand], Start [Opt] length)
 - slice(start [Mand], end [Opt] Not Include End)
 - repeat(Times) [ES6]
 - split(Separator [Opt], Limit [Opt])
*/


let a = "Elzero Web School"
console.log(a.indexOf("Web"))
console.log(a.indexOf("Web" , 8))
console.log(a.indexOf("o"))
console.log(a.lastIndexOf("o"))

console.log(a.slice(2))
console.log(a.slice(1, 7))
console.log(a.slice(-8, 6))
console.log(a.slice(-8, -5))
console.log(a.slice(-9, -1))


console.log(a.repeat(4))

console.log(a.split())
console.log(a.split(""))
console.log(a.split(" " , 6))




/*
 String Methods
 - substring(Start [Mand), End [Opt] Not Including End)
 - Start > End Will Swap
 - Start < 0 It Start From 0
 - Use Length To Get Last Character
 - substr(Start [Mand], Characters To Extract)
 - Start >= Length = ""
 - Negative Start From End
 - includes (Value [Mand], Start [Opt] Default 0) [ES6]
 - startsWith(Value [Mand), Start [Opt] Default 0) [ES6]
 - endsWith(Value [Mand], Length [Opt] Default Full Length) [ES6]
*/


let b = "Elzero Web School";
console.log(b.length);

console.log(b.substring(2, 6))
console.log(b.substring(6, 2))
console.log(b.substring(b.length- 6))
console.log(b.substring(-10, 6))
console.log(b.substring(b.length- 5, b.length- 3))

console.log(b.substr(0))
console.log(b.substr(0, 6))
console.log(b.substr(17))
console.log(b.substr(-3))
console.log(b.substr(-5, 2))


console.log(b.includes("Web"));
console.log(b.includes("Web", 8));


console.log(b.startsWith("E"));
console.log(b.startsWith("E", 2));
console.log(b.startsWith("z", 2));


console.log(b.endsWith("o"));
console.log(b.endsWith("l"));
console.log(b.endsWith("o", 6));