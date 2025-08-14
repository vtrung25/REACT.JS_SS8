function findElement<T> (arr: T[], value: T): T | undefined{
    return arr.find(Element => Element ===  value);
}
console.log(findElement([1, 2, 3, 4, 5], 3)); // Output: 3
console.log(findElement(["apple", "banana", "cherry"], "banana")); // Output: "banana"