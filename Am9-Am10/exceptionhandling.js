try {
    let a = 20;
    console.log(a);
} catch (err) {
    console.log(err.message)
}
finally {
    console.log("Hello welcome")
}


function task(a, b) {
    if (a <= 0) {
        throw new Error("a value is not valid")
    }

    return a * b
}


try {
    console.log(task(20, 4))
    console.log(task(-10, 20))
} catch (error) {
    console.log(error.message)
}
finally {
    console.log("try catch block is completed")
}


let d = new Date().getTime()
console.log(d)
// console.log(d.getDate())
// console.log(d.getDay())
// console.log(d.getFullYear())

let future = new Date(2027, 10, 28).getTime()
console.log(future)

let diff = future - d
console.log(diff)

let days = Math.floor(diff / (24 * 60 * 60 * 1000))
console.log("days", days);

let hours = Math.floor(diff % (24 * 60 * 60 * 1000) / (60 * 60 * 1000))
console.log("hours", hours)

let min = Math.floor(diff % (60 * 60 * 1000) / (60 * 1000))
console.log("minutes", min)

let sec = Math.floor(diff % (60 * 1000) / 1000)
console.log("seconds", sec)