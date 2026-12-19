let form = document.getElementById("form");
let nameInput = document.getElementById("name");
let message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    message.innerHTML = "Thank you!";
    nameInput.value = "";
}); 