// let smallImg = document.getElementsByClassName("oldImg");
// for (let i = 0; i <= smallImg.length; i++) {
//     smallImg[i].src = "../assets/spiderman_img.png";
//     console.log(`img changed ${i}`);
// }

// console.dir(document.querySelector("p"));
// console.dir(document.querySelector("#description"));
// console.dir(document.querySelectorAll("div a"));

// let links = document.querySelectorAll(".box a");

// for(link of links) {
//     link.style.color = "red";
// }
// for(let i = 0; i < links.length; i++) {
//     links[i].style.color = "orange";
// }

       

let para = document.createElement('p');
para.innerText = "Hi, I am red";
document.querySelector('body').prepend(para);

para.classList.add('red');

let heding = document.createElement('h3');
heding.innerText = "I'm blue h3";
document.querySelector('body').prepend(heding);

heding.classList.add('blue');

let div = document.createElement('div');
let h1 = document.createElement('h1');
let p = document.createElement('p');

h1.innerText = "I'm in div";
p.innerText = "ME TOO!";

div.append(h1);
div.append(p);

document.querySelector('body').prepend(div);

div.classList.add('box');

let input = document.createElement('input');
let btn = document.createElement('button');
btn.innerHTML = "Click Me";

document.querySelector('body').append(btn);
document.querySelector('body').append(input);

btn.setAttribute("id", 'btn');
input.setAttribute("placeholder", "Username");


let btn1 = document.querySelector('#btn');
btn.classList.add('btn');

let h = document.createElement('h1');
h.innerHTML = "<u>DOM PRACTICE</u>";
document.querySelector('body').append(h);
h.classList.add('h');
// h.classList.add('underline');

let p1 = document.querySelector('p');
p1.innerHTML = "Apna college <b> delta</b> batch";
document.querySelector('body').append(p1);


