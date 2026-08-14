let heading = document.getElementById("heading");
console.log(heading);
// heading.innerHTML = "<u>Hello World!!!!! program by JS</u>";
heading.textContent = "<u>Hello World!!!!! program by JS</u>";

heading.style.backgroundColor = "#ff0000";


let para = document.getElementsByClassName("para");
console.log(para);
console.log(para[2])

para[0].textContent = "Hello World!!!!! program by JS";

let list = document.getElementsByTagName("li");
console.log(list);

let main = document.querySelector("div");
console.log(main);

let main3 = document.querySelectorAll("#heading")
console.log(main3);


let bd = document.body

console.log(bd.parentNode)

console.log(bd.childNodes)

console.log(bd.children)

console.log(bd.firstElementChild)

console.log(bd.lastElementChild)

console.log(bd.firstElementChild.nextElementSibling)

console.log(bd.lastElementChild.previousElementSibling)

