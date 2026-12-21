//Function - a section of usable code

function happyBirthday(username, age) {
    console.log("Happy Birthday to you");
    console.log(`Happy birthday dear ${username}!`);
    console.log(`You are ${age} years old`);

}

happyBirthday("Bro code",25);

function add(x, y) {
    let result = x + y;
    return result;
}

let answer = add(5,2);
console.log(answer);

function isEven(number) {
    if(number % 2 == 0) {
        return true;
    } else {
        return false;
    }
}

console.log(isEven(7));

function isValidEmail(email) {
    if(email.includes("@")) {
        return true;
    } else {
        return false;
    }
}

console.log(isValidEmail("ElonMusk.com"));
console.log(isValidEmail("BroCode@gmail.com"));
