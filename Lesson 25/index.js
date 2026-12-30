//Array
let fruits = ["apple", "orange", "banana", "coconut"];

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

fruits[2] = "mango";
console.log(fruits[2]);

fruits.push("coconut"); //push the array to end of the array
fruits.pop(); //remove the last element
fruits.unshift("mango");//add to the beginning
fruits.shift();//remove from the beginning

let numOfFruits = fruits.length;
console.log(numOfFruits);

let index = fruits.indexOf("orange");
console.log(index);

//print the elements of the array
for(let i = 0; i < fruits.lengthl; i++) {
    console.log(fruits[i]);
}
console.log("---------");

//print reverse
for(let i = fruits.length - 1; i >= 0; i--) {
    console.log(fruits[i]);
}
console.log("---------");
nl
//for each
for(let fruit of fruits) {
    console.log(fruit);
}
