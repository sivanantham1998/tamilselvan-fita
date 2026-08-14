// what is function
// function is a block of code that performs a specific task
// function is a reusable block of code
// function is a block of code that is executed when it is called
// function is a block of code that can take parameters
// function is a block of code that can return a value

function greet() {
    console.log("Hello World");
    if (true) {
        console.log("Inside if block");
    }
    else {
        console.log("inside false block")
    }
}

// calling function

greet()


// local and global variable

let a = 10;
let b = 20;
function add() {
    // let a = 20;
    // let b = 10;
    console.log(a + b)
}

add()
console.log(a + b)


// function with parameter and arguments

function demo(x = 20, y = 10) {
    console.log(x + y)
}


demo(2, 4)
demo(100, 199)
demo(12, 34)
demo()

// return

function task(x, y) {
    console.log("Return function start")
    return x + y
    console.log("Return function end")
}

console.log(task(10, 20))

// function expression

let z = function () {
    console.log("Function expression")
}

z()

// arrow function

let y = (x, y) => {
    console.log("arrow function working")
    console.log(x + y);

}

y(10, 20)


// setInterval

let interval = setInterval(
    () => {
        console.log("set interval working")
    }, 2000
)


clearInterval(interval)

// setTimeout

let time = setTimeout(
    () => {
        console.log("Set time out working")
    }, 2500
)

clearTimeout(time)

// higher order function

function demo1() {
    console.log("demo 1 working")
}

function demo2(x) {
    console.log("demo 2 working")
    x()
}

demo2(demo1)