/* While loop */
/*
let userName = "";

while(userName === "" || userName === null) {
    userName = window.prompt("Enter your name: ");
}

do {
    userName = window.prompt("Enter your name: ")
} while(userName === "" || userName === null)

console.log(`Hello ${userName}`);
*/

let loggedIn = false;
let userName;
let password;

while(!loggedIn) {
    userName = window.prompt("Enter your username");
    password = window.prompt("Enter your password");

    if(userName == "myUserName" && password === "myPassword") {
        loggedIn = true;
        console.log("You are logged in!");
    } else {
        console.log("Invalid credencials! Please try again");
    }
}