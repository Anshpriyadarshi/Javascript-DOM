let task = document.getElementById("task");
let add = document.getElementById("add");
let list = document.getElementById("list");

add.addEventListener("click", function () {

    if (task.value.trim() === "") {
        return;
    }

    let li = document.createElement("li");
    li.textContent = task.value + " ";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";

    li.appendChild(deleteBtn);
    list.appendChild(li);

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    task.value = "";
});