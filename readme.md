# JavaScript Practice App (Elzero JS)

## 📌 Description | الوصف
هذا التطبيق عبارة عن تطبيق تدريبي تم إنشاؤه أثناء تعلم JavaScript من خلال كورس Elzero Web School.  
التطبيق ليس مشروعًا نهائيًا، بل مساحة حرة لكتابة وتجربة أكواد JavaScript لفهم الأساسيات بشكل عملي.

This application is a practice playground created while learning JavaScript through the Elzero Web School course.  
It is not a final project, but a space to experiment with JavaScript concepts freely.

---

## 🎯 Purpose | الهدف من التطبيق
- التدريب على كتابة أوامر JavaScript
- التعامل مع Console
- فهم Data Types
- تجربة المتغيرات (Variables)
- تنفيذ عمليات حسابية
- فهم أساسيات JavaScript عمليًا

---

## 🧠 Notes | ملاحظات مهمة
- JavaScript ليست لغة تعمل وحدها، لكنها تعتمد على Web APIs
- JavaScript مسؤولة عن منطق التطبيق (Logic)
- معايير JavaScript يتم تحديدها بواسطة ECMAScript
- الأكواد غالبًا يتم تنفيذها داخل Console
- النتائج قد تظهر في الصفحة أو في Console فقط

---

## 🖥️ Console Usage | استخدام الـ Console
- طباعة أي قيمة أو نص
- عرض Arrays و Objects
- تنفيذ أوامر وتجارب سريعة

### Examples:
```js
console.log("Nada");
console.log(500);
console.table([10, 15, 17]);


Console Styling
%c تُستخدم قبل النص لتطبيق style معين عليه

console.log("%cHello JS", "color: red; font-size: 20px;");




Data Types Intro
console.log(typeof "Nada"); // string
 console.log(typeof 500); // number
 console.log(typeof [10, 15, 17]); // object
console.log(["Nada", "Ahmed", "Hanar"]);
 console.log(typeof {
  name: "Nada",
  age: 17,
  country: "EG"
}); // object
 console.log(typeof true); // boolean
Variables
var لا ينبه عند تكرار اسم المتغير
let و const يمنعوا تكرار اسم المتغير
let و const أكثر أمانًا


var x = 10;
let name = "Nada";
const age = 23;

Variable Scope
فهم الفرق بين Global Scope و Local Scope
تأثير المتغيرات داخل وخارج البلوكات

Escape Characters

console.log("Nada Ahmed");
console.log("Nada \"Ahmed\"");
console.log("Nada \nAhmed");

Template Literals

let name = "Nada";
let age = 23;

console.log(My name is ${name} and my age is ${age});

Operations & Calculations
يمكن تنفيذ عمليات حسابية مباشرة داخل Console

console.log(50 * 100); // 5000
console.log(5000 + 1000); // 6000
