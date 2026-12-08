let btn = document.getElementById("btn");
let darkMode = false;

btn.addEventListener("click", function () {
    if (darkMode === false) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        btn.innerHTML = "Light Mode";
        darkMode = true;
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

        btn.innerHTML = "Dark Mode";
        darkMode = false;
    }
});