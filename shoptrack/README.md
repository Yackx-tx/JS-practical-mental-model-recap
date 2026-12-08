Why this order? 
This order is because of dependency level where the current file depends onto the previous. That's to say basics.js depends onto the data.js

== VS ===
== is known as loose equality operator. It compares two values whether they ar equal but if values have different data types, JavaScript may automatically coonvert one value into another before comapring them and this is called type coercion.
For example: Comparing a number and a string
console.log(10 =="10")// 10- number and "10"- is a string
 output: true

 === is regarded as strict equality operator
 It checks if the two value is both similar in value and data type
 i.e:console.log(5 === 5);       // true