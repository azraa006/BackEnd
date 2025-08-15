
//Default Export

const sub=require ("./sub")
const mul=require ("./mul")
const div=require ("./div")

//Named Imports
const { add1 , add2 }=require("./add")


console.log(add1(5,5));
console.log(add2(1,2,3));
console.log(sub(5,5));
console.log(mul(5,5));
console.log(div(5,5));