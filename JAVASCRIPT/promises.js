function savetodb(data, success, failure) {
    let internetSpeed = Math.floor(Math.random() * 10) + 1;
    if (internetSpeed > 4) {
        success();
    }
    else {
        failure();
    }
}

savetodb("Apna College", () => {
    console.log("success: your data was saved");
    savetodb("Hello World", () => {
        console.log("data was saved");
    }, () => {
            console.log("data not saved");
            savetodb("Apna", () => {
                console.log("saved");
            }, () => {
                console.log("not");
            })
        });
},
    () => {
        console.log("failure: weak connection! data not saved");
    }); 