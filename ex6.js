"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findElement(arr, value) {
    return arr.find(Element => Element === value);
}
console.log(findElement([1, 2, 3, 4, 5], 3)); // Output: 3
console.log(findElement(["apple", "banana", "cherry"], "banana")); // Output: "banana"
