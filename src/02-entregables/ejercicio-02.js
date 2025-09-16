console.log("************** DELIVERABLE 02 *********************");

const concat = (a, b) => [...a, ...b];

console.log(concat([1,2,3],[2,4,6])); 

console.log("************ Opcional ************");

const concat2 = (...arrays) => arrays.flatMap(arr => [...arr]);

console.log(concat2([1],[2],[3],[4,5,6]));