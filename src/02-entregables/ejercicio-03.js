console.log("************** DELIVERABLE 03 *********************");

console.log("************** Clone *********************");

function clone(source) {
    return { ...source };
}

const sourceObject = { name: "Maria", surname: "Ibañez", country: "SPA" };
const clonedObject = clone(sourceObject);

console.log("Original:", sourceObject);
console.log("Cloned:", clonedObject);

console.log("************** Merge *********************");

function merge(source, target) {
    return { ...target, ...source };
}

const a = { name: "Maria", surname: "Ibañez", country: "SPA" };
const b = { name: "Luisa", age: 31, married: true };

console.log("Merge result:", merge(a, b));
