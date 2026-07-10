let inp = document.querySelector("#tex");



let p = document.querySelector("p");

inp.addEventListener("input", function() {
    console.log(inp.value);
    p.innerText = inp.value;

});

let para = document.createElement("p");
para.innerText = "hii";
console.log(para.innerText);
document.querySelector("body").append(para.innerText);