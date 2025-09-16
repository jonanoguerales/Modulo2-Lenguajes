console.log("************** DELIVERABLE 01 *********************");

console.log("************ Head ************");
const head = ([a]) => a;

console.log(head([1, 2, 3])); 

console.log("************ Tail ************");

const tail = ([a, ...b]) => b;

console.log(tail([1, 2, 3]));

console.log("************ Init ************");

const init = (a) => a.slice(0, -1);

console.log(init([1, 2, 3]));

console.log("************ Last ************");

const last = (a) => [...a].pop();

console.log(last([1, 2, 3]));

