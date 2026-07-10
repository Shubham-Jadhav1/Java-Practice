//  Question 1 

let h1 = document.querySelector("h1");
let p = document.querySelector('p');

p.addEventListener("mouseout", function() {
    console.log("It's working");
});

let input = document.querySelector("input");

input.addEventListener("keypress", function() {
    console.log("kew pressed");
});

window.addEventListener("scroll", function() {
    console.log("Scrolling");
});

window.addEventListener("load", function() {
    console.log("Loded");
});

// QUESTION 2

// let btn = document.querySelector("button");
// btn.addEventListener("click", function() {
//     console.log("button clicked");
// })
// btn.style.color = "blue";

// QUESTION 3
// let input = document.querySelector("input");
// let h2 = document.querySelector("h2");

// input.addEventListener("input", function() {
//     console.log( "Value inserted");

//     h2.innerText = input.value.replace(/[^a-zA-Z ]/g,""); 
// });