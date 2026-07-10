// let btn = document.querySelector('button');
// console.dir(btn);

// btn.onclick = function() {
//     console.log("button is working");
// }


// let btns = document.querySelectorAll("button");

// for (btn of btns) {
    // btn.onclick = sayHello;
    // btn.onmouseenter = function() {
    //     console.log("You entered a button");
    // }
//     btn.addEventListener("click", sayHello);
//     btn.addEventListener("click", sayName);
//     btn.addEventListener("dblclick", function() {
//         console.log("You clicked dbl");
//     });
// }

// function sayHello() {
//    alert("Hii");
// }

// function sayName() {
//     alert("Hello")
// }

// let p = document.querySelector("p");
// p.addEventListener("click", function() {
//     console.log("Clicked");
// })

// let div = document.querySelector("div");

// div.addEventListener("mouseenter", function() {
//     console.log("Mouse inside box");
// })

// let btn = document.querySelector("button");
// btn.innerHTML = "hii";
// document.querySelector("div").append(btn);


let btn = document.querySelector("button");

let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");
let p = document.querySelector("p");

 function changeColor() {
    console.log(this.innerText);
    this.style.backgroundColor = "orange";
    this.style.color = "blue";
}

btn.addEventListener("click", changeColor);
h1.addEventListener("click", changeColor);
h3.addEventListener("click", changeColor);
p.addEventListener("click", changeColor);

