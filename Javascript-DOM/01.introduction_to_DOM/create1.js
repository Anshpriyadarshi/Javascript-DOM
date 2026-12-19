let form = document.getElementById("torm");
let inp = document.getElementById("inp");
let list = document.getElementById("list");

form.addEventListener("submit", submitFunc);

let preStore = JSON.parse(localStorage.getItem("todo")) || []

let li = document.createElement("li")
li.innerHTML = `<p>${inp.value}</p>`;
let btn = document.createElement("button")
btn.innerHTML = "remove"
li.appendChild(btn)
list.append(li);
preStore.push(inp.value)
localStorage.setItem("todo", JSON.stringify(preStore))

btn.addEventListener("click", function () {
    li.remove()
});
