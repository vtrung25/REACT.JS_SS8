"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findFirtElement(arr) {
    return arr.find(element => element % 2 === 0);
}
console.log(findFirtElement([1, 2, 3, 4, 5])); // Output: 2
console.log(findFirtElement([7, 9, 11])); // Output:
