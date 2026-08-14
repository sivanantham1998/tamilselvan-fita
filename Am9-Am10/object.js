let a = {
    name: "Tamil",
    location: "Chennai",
    isStudent: true,
    age: 22,
    family: {
        father: "working",
        mother: "homemaker",
        sibling: "student"
    },
    hobbies: ["play", "tv", "books"]
}
console.log(a);
console.log(typeof a);
// dot notation
console.log(a.isStudent);
console.log(a.name)
console.log(a.family.sibling)
console.log(a["name"])


// array

let b = ["html", "css", "js", "react", "node", "python", 4, 66, true, false, null]
console.log(b);
console.log(typeof b);
console.log(b[0]);
console.log(b[3]);
console.log(b.at(-5))
console.log(b.length)
console.log(b.concat(["demo", "tamilnadu"]))
console.log(b.find((item) => item === "react"))
console.log(b.includes("mongodb"))
console.log(b.indexOf("react"))
console.log(b.lastIndexOf("react"))
console.log(b.slice(1, 5));
console.log(b.sort());


// add elements to array

// push

b.push("mongodb")
b.unshift("typescript")
b.splice(2, 0, "chennai,erode")
console.log(b);


// remove elements from array
// pop
b.pop()
b.shift()
b.splice(2, 1)
console.log(b);


// for (let i = 0; i < b.length; i++) {
//     console.log(b[i])
// }


// for (let i in b) {
//     console.log(b[i])
// }

// for (let i of b) {
//     console.log(i)
// }

// b.forEach(
//     (item, index) => {
//         console.log(item, index)
//     }
// )

// let newArray = b.map(
//     (item, index) => {
//         console.log(item, index)
//         return index * 2
//     }
// )
// console.log(newArray)


// let ans = b.filter((item, index) => item === "react")
let ans = b.filter((item, index) => {
    return typeof item === "string" && item.includes("t")
})

console.log(ans)


let mark = [200, 67, 90, 98]

let result = mark.reduce(
    (a, b) => {
        return a + b
    }, 0
)
console.log(result)