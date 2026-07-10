function savetodb() {
    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() * 10) +1;

        if (internetSpeed > 4) {
            resolve("data saved");
        } else {
            reject("data was rejected");
        }
    });
}

savetodb("hii")
.then((result) => {
    console.log("data 1 saved");
    console.log("result of promises: ",result);
    return savetodb("data 2")
})

.then((result) => {
    console.log("data 2");
    console.log("result of promises",result);
    return savetodb("hello");
})

.then((result) => {
   
    console.log("data3 saved");
     console.log("result of promises",result);
})

.catch((error) => {
    console.log("rejected");
    console.log("error of promises: ",error);
});
