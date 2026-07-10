let inp = document.querySelector("input");
inp.addEventListener("keydown", function(event) {
     // console.log("key was pressed");
    // console.log("Key =", event.key);
    console.log("Code =",event.code);

    if (event.code == "KeyU") {
        console.log("Character moves up");
    }
    else if(event.code == "ArrowDown") {
        console.log("Character moves down");
    }
    else if(event.code == "ArrowLeft") {
        console.log("Character moves left");
    }
    else if(event.code == "ArrowRight") {
        console.log("Character moves right");
    }
})