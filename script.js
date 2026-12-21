function sendMessage() {

    let name = document.getElementById("name").value.trim();

    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    if (name === "" || message === "") {

        result.style.color = "red";
        result.innerHTML = "Please enter your name and message.";

    } else {

        result.style.color = "green";
        result.innerHTML = "Thank you, " + name + "! Your message was submitted successfully.";

        document.getElementById("name").value = "";
        document.getElementById("message").value = "";
    }
