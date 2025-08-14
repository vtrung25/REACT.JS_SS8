function fushion<T extends object, U extends object>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}
const person = { name: "John", age: 30 };
const address = { city: "New York", country: "USA" };
const personWithAddress = fushion(person, address);
console.log(personWithAddress); // Output: { name: 'John', age: 30, city: 'New York', country: 'USA' }