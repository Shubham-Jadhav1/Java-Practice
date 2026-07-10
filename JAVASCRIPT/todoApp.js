let todo = [];

let req = prompt("Please enter your requist");
while(true) {
    
    if (req == "quit") {
        console.log("Quitting App");
        break;
    }

    if (req == "list") {
        console.log("--------");
        for (let i = 0; i < todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("---------");
     
    } else if (req =="add") {
        let task = prompt("Please enter the task you want");
      
       todo.push(task);
        console.log("Task added");
    } else if (req == "delete") {
        let ind = prompt("Please enter the task index");
        todo.splice(ind, 1);
        console.log("Task deleted");
    }
    else {
        console.log("Wrong requist");
    }
     req = prompt("Please enter your requist");
     
}