$(document).ready(function(){
    $("#loginForm").submit(function(event){
        event.preventDefault();

        let username = $("#username").val().trim();
        let password = $("#password").val().trim();

        // Hardcoded credentials
        const correctUsername = "admin";
        const correctPassword = "123456";

        if(username === "" || password === "") {
            $(".error-msg").text("Please fill all fields");
        } else if(username === correctUsername && password === correctPassword) {
            $(".error-msg").text("");
            // Redirect to dashboard page
            window.location.href = "dashboard.html";
        } else {
            $(".error-msg").text("Wrong data entered");
        }
    });
});
