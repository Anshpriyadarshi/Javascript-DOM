let inp = document.getElementById("inp");
let stats = document.getElementById("stats");
let form = document.getElementById("form");
let list = document.getElementById("list");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let task = inp.value.trim();
    let stat = stats.value;

    if (task === "") {
        return;
    }

    let li = document.createElement("li");
    let btn = document.createElement("button");

    btn.innerHTML = "Delete";
    btn.type = "button";

    li.innerHTML = `
        <h4></h4>
        <p></p>
    `;

    li.querySelector("h4").textContent = task;
    li.querySelector("p").textContent = `Status: ${stat}`;

    li.appendChild(btn);
    list.append(li);

    btn.addEventListener("click", function() {
        li.remove();
    });

    inp.value = "";
});