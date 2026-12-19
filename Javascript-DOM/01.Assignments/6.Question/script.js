let box = document.getElementById("box");

if (localStorage.getItem("boxColor")){
    box.style.backgroundColor = localStorage.getItem("boxColor");
}

document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        event.preventDefault();

        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);

        let color = `rgb(${r},${g},${b})`;
        box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        localStorage.setItem("boxColor",color);
    }
});