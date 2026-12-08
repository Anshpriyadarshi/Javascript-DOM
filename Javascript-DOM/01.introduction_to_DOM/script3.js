let btn = document.getElementsByClassName("btn");
let w = document.getElementById("winner");
let turn = document.getElementById("turn");

let start0 = document.getElementById("start0");
let startX = document.getElementById("startX");

let prev = "0";
let gameActive = true;

function startWith0() {
    prev = "X";
    turn.innerHTML = "0 turn";
}

function startWithX() {
    prev = "0";
    turn.innerHTML = "X turn";
}

start0.addEventListener("click", startWith0);
startX.addEventListener("click", startWithX);

for (let i = 0; i < btn.length; i++) {

    btn[i].addEventListener("click", clickFunc);

    function clickFunc() {

        if (btn[i].innerHTML !== "" || !gameActive) {
            return;
        }

        start0.removeEventListener("click", startWith0);
        startX.removeEventListener("click", startWithX);

        start0.disabled = true;
        startX.disabled = true;

        if (prev === "0") {
            btn[i].innerHTML = "X";
            turn.innerHTML = "0 turn";
            prev = "X";
        } else {
            btn[i].innerHTML = "0";
            turn.innerHTML = "X turn";
            prev = "0";
        }

        win();
    }
}

let winCond = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 4, 8],
    [2, 4, 6],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8]
];

function win() {

    for (let i = 0; i < winCond.length; i++) {

        let text = [];

        for (let j = 0; j < 3; j++) {
            text[j] = btn[winCond[i][j]].innerHTML;
        }

        if (
            text[0] !== "" &&
            text[0] === text[1] &&
            text[1] === text[2]
        ) {
            w.innerHTML = `${text[0]} is winner`;
            turn.innerHTML = "Game Over";
            gameActive = false;
            return;
        }
    }

    let allFilled = true;

    for (let i = 0; i < btn.length; i++) {
        if (btn[i].innerHTML === "") {
            allFilled = false;
        }
    }

    if (allFilled) {
        w.innerHTML = "It's a draw!";
        turn.innerHTML = "Game Over";
        gameActive = false;
    }
}