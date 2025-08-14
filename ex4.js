"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function fushion(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const person = { name: "John", age: 30 };
const address = { city: "New York", country: "USA" };
const personWithAddress = fushion(person, address);
console.log(personWithAddress); // Output: { name: 'John', age: 30, city: 'New York', country: 'USA' }
