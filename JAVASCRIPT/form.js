let form = document.querySelector("form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("form submited");
    // let user = document.querySelector("#user");
    // let pass = document.querySelector("#pass");

    // let user = form.elements[0];
    // let pass = this.elements[1];
    
    // console.log(user.value);
    // console.log(pass.value);
    // alert(`Hi ${user.value} your password is set to ${pass.value}`);

   
});
 let user = document.querySelector("#user");

    user.addEventListener("change", function() {
        console.log("change event");
        console.log("Final Value =", this.value);
    });

     user = document.querySelector("#user");
    user.addEventListener("input", function() {
        console.log("input event");
        console.log("Final Value =", this.value);
    });