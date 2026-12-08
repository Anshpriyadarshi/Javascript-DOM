let box = document.getElementById("box");

document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        event.preventDefault();

        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);

        box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }
});