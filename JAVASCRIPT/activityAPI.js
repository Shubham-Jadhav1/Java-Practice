let url  = "http://universities.hipolabs.com/search?name=";

let btn = document.querySelector("button");

btn.addEventListener("click", async() => {
    let country = document.querySelector("#inp").value;
    console.log(country);
    
    let colArr = await getColleges(country);
    
    show(colArr);

}); 

function show(colArr) {
    let list = document.querySelector("#list")
    list.innerText = "";
    for(col of colArr) {
        console.log(col.name);
        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);

    }
}

async function getColleges(country) {
    try{
        let res = await axios.get(url + country);
        console.log(res);
        
        return res.data;

    } catch(e) {
        console.log("error -", e);
        return [];
    }
}




// const url = "http://universities.hipolabs.com/search?country=India";
// let btn = document.querySelector("button");

// btn.addEventListener("click", async () => {

//     let collegeName = document.querySelector("#inp").value;

//     let colleges = await getColleges();

//     let filtered = colleges.filter(college =>
//         college.name.toLowerCase().includes(collegeName.toLowerCase())
//     );

//     show(filtered);

// });

// function show(colArr) {

//     let list = document.querySelector("#list");
//     list.innerHTML = "";

//     colArr.forEach(col => {
//         let li = document.createElement("li");
//         li.innerText = col.name;
//         list.appendChild(li);
//     });

// }

// async function getColleges() {

//     try {

//         let res = await axios.get(url);
//         console.log(res.data);
//         return res.data;

//     } catch(err) {

//         console.log("error", err);
//         return [];
//     }

// }