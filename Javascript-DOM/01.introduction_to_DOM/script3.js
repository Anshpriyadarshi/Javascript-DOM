let btn = document.getElementsByClassName("btn");
let w = document.getElementById("winner");
let prev = true;
let gameActive = true;

for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", function() {
        if(btn[i].innerHTML === "" && gameActive){
            btn[i].innerHTML = prev ? "X" : "0";
            prev = !prev;
            win();
        }
    });
}

let winCond = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 4, 8], [2, 4, 6], [0, 3, 6], [1, 4, 7], [2, 5, 8]];

function win() {
    let winnerFound = false;

    for (let i = 0; i < winCond.length; i++) {
        let text = [];
        for (let j = 0; j < 3; j++) {
            text[j] = btn[winCond[i][j]].innerHTML;
        }

        if (text[0] !== "" && text[0] === text[1] && text[1] === text[2]) {
            w.innerHTML = `${text[0]} is winner`;
            gameActive = false;
            winnerFound = true;
        }
    }

    if (!winnerFound) {
        let allFilled = true;
        for (let i = 0; i < btn.length; i++) {
            if (btn[i].innerHTML === "") allFilled = false;
        }
        if (allFilled) {
            w.innerHTML = "It's a draw!";
            gameActive = false;
        }
    }
}


