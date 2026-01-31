"use strict";
// any type
let randomValue = "Hello";
randomValue = 10;
randomValue = true;
// unknown type
let value = "world";
if (typeof value === 'string') {
    console.log(value.toLocaleUpperCase());
}
// void
function logMessage() {
    console.log('User Logged In Successfully');
}
logMessage();
// null
let noValue = null;
console.log(noValue);
// undefine
let notAssigned = undefined;
console.log(notAssigned);
