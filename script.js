const boxes = document.querySelectorAll('.box');
const resetBtn = document.querySelector('#reset-btn');
let newBtn = document.querySelector('.new-btn');
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector('#msg');

let turnO = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

function resetGame() {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add('hide');

}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("button was clicked..");
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

function disableBoxes() {
    for (let box of boxes) {
        box.disabled = true;
    }
}
function enableBoxes() {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

function showWinner(winner) {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

function checkWinner() {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log("Winner", pos1);
                showWinner(pos1)
            };
        };
    };
};

newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);