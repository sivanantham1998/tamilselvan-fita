let main = document.querySelector(".main")

main.addEventListener("click", () => {
    console.log("clicked");
})

main.addEventListener("dblclick", () => {
    console.log("double clicked");
})

main.addEventListener("mouseover", () => {
    console.log("mouse over");
})

main.addEventListener("mouseenter", () => {
    console.log("mouse enter");
})

main.addEventListener("mouseleave", () => {
    console.log("mouse leave");
})

main.addEventListener("mouseout", () => {
    console.log("mouse out");
})

main.addEventListener("mousemove", (e) => {
    console.log(e.offsetX, e.offsetY);
})

let body = document.body
function handleKeyDown(e) {
    console.log(e.key, "pressed");
}
body.addEventListener("keydown", handleKeyDown)

body.addEventListener("keyup", (e) => {
    console.log(e.key, "released");
})

body.addEventListener("keypress", (e) => {
    console.log(e.key, "typing")
})


function remove() {
    body.removeEventListener("keydown", handleKeyDown)
}



let form = document.getElementById("login_form")
let name = document.getElementById("name")

name.addEventListener("change", (e) => {
    console.log(e.target.value)
})
form.addEventListener("submit", (e) => {
    e.preventDefault()

    if (!name.value) {
        alert("please enter name!!")
    }
    else {
        console.log(name.value)
    }
})

form.addEventListener("reset", () => {
    alert("form reset")
})
