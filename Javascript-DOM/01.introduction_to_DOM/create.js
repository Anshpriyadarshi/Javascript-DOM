let btn = document.getElementById("btn")
btn.addEventListener("click", function () {

    localStorage.setItem("color", "red")
    localStorage.setItem("text", "clicked")

    document.body.style.backgroundColor = "red"
    btn.innerHTML = "clicked"
})
let color = localStorage.getItem("color")
console.log(color)
let text = localStorage.getItem("text")
btn.innerHTML = text

document.body.style.backgroundColor = color