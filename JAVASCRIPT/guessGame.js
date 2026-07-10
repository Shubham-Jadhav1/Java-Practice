const max = prompt("Enter max Number");
const random = Math.floor(Math.random() * max) + 1;

let guess = prompt("guess the number");

while(true) {
    if (guess == "quit") {
        console.log("User quit")
        break;
    }

    if (guess == random) {
        console.log("You are right! random number was:", guess);
        break;
    }  else if (guess < random) {
        guess = prompt("Hint: Your guess was too small. Please try again");
    } else {
        guess = prompt("Hint: Your guess was too large. Please try again");
    }
    console.log(guess);
}