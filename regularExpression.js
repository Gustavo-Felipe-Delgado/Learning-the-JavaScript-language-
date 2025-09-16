//Example of a regular expression

var string1 = "This is a string";
var string2 = "This is also a string";
var string3 = "Ans this right here, is also a very string";

var regex = /this/;

var test = regex.test(string1);
var test1 = regex.test(string2);
var test2 = regex.test(string3);

console.log(test);
console.log(test1);
console.log(test2);
