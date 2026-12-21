//Variable scope - where a variable is recognized and accesible (local vs scope)
function1();

//Local variable
function function1() {
    let x = 1;
    console.log(x);
}

function function2() {
    let y = 2;
    console.log(y);
}

//Global variable
let z = 3;

function function3() {
    console.log(z);
}