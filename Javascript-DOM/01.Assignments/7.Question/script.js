let count = 0;

let number = document.getElementById("count");
let increase = document.getElementById("increase");
let decrease = document.getElementById("decrease");
let reset = document.getElementById("reset");

if (localStorage.getItem("count")) {
    count = parseInt(localStorage.getItem("count"));
}

updateCount();

increase.addEventListener("click", function () {
    count++;
    updateCount();
});

decrease.addEventListener("click", function () {
    count--;
    updateCount();
});

reset.addEventListener("click", function () {
    count = 0;
    updateCount();
});

function updateCount() {
    number.innerHTML = count;
    localStorage.setItem("count", count);

    if (count > 0) {
        number.style.color = "green";
    } else if (count < 0) {
        number.style.color = "red";
    } else {
        number.style.color = "black";
    }
}