let url2 = "https://dog.ceo/api/breeds/image/random";

let btn = document.querySelector("button");
btn.addEventListener( "click", async () => {
    let link = await getImg();
    console.log(link);
    let img = document.querySelector("#result");
    img.setAttribute("src", link);
})


async function getImg() {
    try{
    let res = await axios.get(url2);
    return res.data.message;
    }
    catch(e) {
        console.log("error -", e);
        return "No data found";
    }
}


// let url = "https://catfact.ninja/fact";


// let btn = document.querySelector("button");
// btn.addEventListener( "click", async () => {
//     let fact = await getFact();
//     console.log(fact);
//     let p = document.querySelector("#result");
//     p.innerText = fact;
// })


// async function getFact() {
//     try{
//     let res = await axios.get(url);
//     return res.data.fact;
//     }
//     catch(e) {
//         console.log("error -", e);
//         return "No data found";
//     }
// }