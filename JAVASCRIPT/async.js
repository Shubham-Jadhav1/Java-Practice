 async function greet() {
    return "hello";
}

greet()
.then((result) => {
    // throw("404 error");
    console.log("executed");
    console.log(result);
})
.catch((error) => {
    console.log("rejected");
    console.log(error);
});

