if (true) {
    console.log("this is true statement")
}
else {
    console.log("this is false statement")
}


let age = 30;
if (age >= 18) {     //(20>=18)
    console.log("Eligible")
} else {
    console.log("Not Eligible")
}

let mark = 96;

if ((mark >= 90) && (mark <= 100)) {            // (77>=90) && (77<=100)
    console.log("Grade A");
}
else if ((mark >= 80) && (mark <= 89)) {        // (77>=80) && (77<=89)
    console.log("Grade B")
}
else if ((mark >= 70) && (mark <= 79)) {        //(77>=70) && (77<=79)
    console.log("Grade C")
}
else {
    console.log("Fail")
}


if (age >= 20) {
    console.log("Eligible for blood donote");
    let weight = 49;
    if (weight >= 50) {
        console.log("Donate blood");
    }
    else {
        console.log("Low weight");
    }
}
else {
    console.log("Not eligible for donate");

}


switch (true) {
    case ((mark >= 90) && (mark <= 100)):
        console.log("Grade A");
        break;
    case ((mark >= 80) && (mark <= 89)):
        console.log("Grade B");
        break;
    case ((mark >= 70) && (mark <= 79)):
        console.log("Grade c");
        break;
    default:
        console.log("Fail");
}
