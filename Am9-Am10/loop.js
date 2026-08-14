for (let i = 1; i <= 10; i++) {
    console.log(i);
}

for (let i = 10; i >= 0; i--) {
    console.log("decrement", i);

}

for (let i = 0; i <= 5; i++) {
    console.log("i value", i);
    for (let j = 0; j <= i; j++) {
        console.log("j value", j);
    }
}

// while(entry-controlled-loop) , do..while(exit-controlled-loop)

let a = 1;
while (a <= 5) {
    console.log("a value is", a);
    a++
}

let b = 3
do {
    console.log("b value is", b);
    b++
}
while (b < 3)


// star pattern


for (let i = 1; i <= 5; i++) {
    let str = ""

    for (let j = 1; j < i; j++) {
        str += "*"
    }
    console.log(str);
}


for (let i = 1; i <= 10; i++) {
    if (i == 5) {
        continue;
    }
    console.log(i);
}

for (let i = 1; i <= 100; i++) {
    if (i % 2 == 0) {
        console.log("even", i);
    }
}

