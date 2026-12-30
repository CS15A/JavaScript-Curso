/** Spread operator -
 * ... allows an iterable such as an array or string to be expanded into separate
 * into separate elements(unpacks the elements)
*/

let numbers = [1, 2, 3, 4, 5];
let maximum = Math.max(...numbers);
console.log(maximum);

let mininum = Math.min(...numbers);
console.log(mininum);

let username = "Bro Code";
let letters = [...username].join("-");
console.log(letters);

let fruits = ["apple", "orange", "banana"];
let vegetables = ["carrots", "celery", "potatoes"];
let newFruits = [...fruits];
let foods = [...fruits, ...vegetables, "eggs", "milk"];
console.log(newFruits);
console.log(foods);