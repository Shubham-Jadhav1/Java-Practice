function savetobd() {
    return new Promise((resolve, reject) => {
      let internetSpeed = Math.floor(Math.random() * 10) +1;
     if (internetSpeed > 4) {
        resolve("success: your data saved");
     }
     else {
        reject("failure: weak connection ");
     }
    });
}

savetobd("apna")
.then(() => {
    console.log("saved");
    savetobd("hii");
})

.catch(() => {
    console.log("not");
});