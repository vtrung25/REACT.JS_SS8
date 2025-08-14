"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function flatten(arr) {
    let result = [];
    for (const item of arr) {
        if (Array.isArray(item)) {
            result = result.concat(flatten(item));
        }
        else {
            result.push(item);
        }
    }
    return result;
}
console.log(flatten([1, [2, 3], [4, [5, 6]]])); // Output: [1, 2, 3, 4, 5, 6]
console.log(flatten(["apple", ["banana", "cherry"], "date"])); //
