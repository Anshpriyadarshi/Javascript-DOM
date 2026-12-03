let btn = document.getElementById("btn");

btn.addEventListener("keydown", changeBackground);
function changeBackground(e) {
    if (e.key) {
        console.log(e);
    }
    console.log("in function");
    
    let a = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let c = Math.floor(Math.random() * 256);
    
    document.body.style.backgroundColor = `rgb(${a},${b},${c})`;

    let d = Math.random();
    console.log(d);
}

let inp = document.getElementById("inp");
inp.addEventListener("keydown", key);
function key(e) {
    if (e.key === "f") {
        let a = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256); //
        let c = Math.floor(Math.random() * 256);
        
        document.body.style.backgroundColor = `rgb(${a}, ${b}, ${c})`;
    }
}
