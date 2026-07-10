h1 = document.querySelector("h1");

// h1.style.color = "color";


// function changeColor(color, delay,nextColorChange) {
//     setTimeout(() =>{
//    h1.style.color = color;
//    if(nextColorChange)
//      nextColorChange();
// },delay);
// }

// changeColor("red", 1000, () => {
//  changeColor("green", 1000, () => {
//     changeColor("blue", 1000)
//  })
// });


// WITH THE HELP OF PROMIMSES METHOD

// function changeColor(color, delay) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             h1.style.color = color;
//             resolve("color changed");

//         }, delay)
//     })
// }   


// changeColor("red", 1000)
// .then(() => {
//     console.log("red color was changed");
//     return changeColor("orange", 1000);
// })
// .then(() => {
//     console.log("orange color was changed");
//     return changeColor("green", 1000);
// })
// .then(() => {
//     console.log(" green color was changed");
    
// });
// callbacks nesting -> callback hell



// WITH THE HELP OF ASYNC AND AWAIT KEYWORLD

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 5) + 1;
            if (num > 3) {
                reject("promise rejected");
            }
            h1.style.color = color;
            resolve("color changed");

        }, delay)
    })
}  


async function demo() {
    try {
  await changeColor("red", 1000);
   await changeColor("green", 1000);
   await changeColor("orange", 1000);
   await changeColor("blue", 1000);
} catch(error) {
    console.log("error caught")
    console.log(error);
}
  
  let a = 5;
  console.log(a);
  console.log("new value is:",3 + a);
} 
demo();