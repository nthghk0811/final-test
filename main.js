const startBtn = document.querySelector("button.startBtn");
const timer = document.querySelector(".timer span");

let seconds = 0;
let timerInterval;
let move = 0;
let gameNumber =1


function formatTimer() {
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;
    timer.textContent = String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
}


let board = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, null]
];


function shuffle() {
    let eColumn = 3, eRow = 2;
    const directions = [
        { r: 1, c: 0 },
        { r: -1, c: 0 },
        { r: 0, c: -1 },
        { r: 0, c: 1 }
    ];

    for (let i = 0; i < 100; i++) {
        let valid = directions.filter((e) => {
            let newColumn = eColumn + e.c;
            let newRow = eRow + e.r;
            return (newColumn >= 0 && newColumn < 4) && (newRow >= 0 && newRow < 3);
        });

        let move = valid[Math.floor(Math.random() * valid.length)];
        let newColumn = eColumn + move.c;
        let newRow = eRow + move.r;


        [board[eRow][eColumn], board[newRow][newColumn]] =
            [board[newRow][newColumn], board[eRow][eColumn]];

        eRow = newRow;
        eColumn = newColumn;
    }
}


function render() {
    const container = document.querySelector(".num-table");
    container.innerHTML = "";

    for (let row = 0; row < board.length; row++) {
        for (let column = 0; column < board[row].length; column++) {
            const value = board[row][column];
            const cell = document.createElement("div");
            cell.classList.add("cell");

            if (value !== null) {
                cell.textContent = value;
                switch (value) {
                    case 1: cell.classList.add('bg-green-100', 'text-green-500'); break;
                    case 2: cell.classList.add('bg-red-100', 'text-red-500'); break;
                    case 3: cell.classList.add('bg-blue-100', 'text-blue-500'); break;
                    case 4: cell.classList.add('bg-purple-100', 'text-purple-500'); break;
                    case 5: cell.classList.add('bg-yellow-100', 'text-yellow-500'); break;
                    case 6: cell.classList.add('bg-pink-100', 'text-pink-500'); break;
                    case 7: cell.classList.add('bg-indigo-100', 'text-indigo-500'); break;
                    case 8: cell.classList.add('bg-gray-100', 'text-gray-500'); break;
                    case 9: cell.classList.add('bg-emerald-100', 'text-emerald-500'); break;
                    case 10: cell.classList.add('bg-amber-100', 'text-amber-500'); break;
                    case 11: cell.classList.add('bg-lime-100', 'text-lime-500'); break;
                }
            } else {
                cell.classList.add('bg-black');
            }
            container.appendChild(cell);
        }
    }
}


startBtn.addEventListener("click", () => {
    if (startBtn.textContent.trim() === "Bắt đầu") {
        shuffle();
        render();
        startBtn.textContent = "Kết thúc";
        startBtn.style.backgroundColor = "red";

        seconds = 0;
        move=0
        formatTimer();
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            seconds++;
            formatTimer();
        }, 1000);
    } else {
        startBtn.textContent = "Bắt đầu";
        startBtn.style.backgroundColor = "green";
        clearInterval(timerInterval);
    }
});

document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase()
    let blackRow, blackCol;

    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (board[row][col] === null) {
                blackRow = row;
                blackCol = col;
            }
        }
    }

    let targetRow = blackRow, targetCol = blackCol;
    switch (key) {
        case "a":
        case "arrowleft":
            if (blackCol > 0) targetCol = blackCol - 1;
            break;
        case "d":
        case "arrowright":
            if (blackCol < 3) targetCol = blackCol + 1;
            break;
        case "w":
        case "arrowup":
            if (blackRow > 0) targetRow = blackRow - 1;
            break;
        case "s":
        case "arrowdown":
            if (blackRow < 2) targetRow = blackRow + 1;
            break;
    }

    if (targetRow !== blackRow || targetCol !== blackCol) {
        [board[blackRow][blackCol], board[targetRow][targetCol]] =
            [board[targetRow][targetCol], board[blackRow][blackCol]];
        render();

        move++;

        if (winCheck()) {
            clearInterval(timerInterval);
            alert("You win!");
            history(gameNumber++,move,timer.textContent)
    }
    }
    console.log("Black pos:", blackRow, blackCol);
    console.log("Target pos:", targetRow, targetCol);

})

function winCheck() {
    let c = 1;
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
            if (row === 2 && col === 3) {
                if (board[row][col] !== null) return false;
            } else {
                if (board[row][col] !== c) return false;
                c++;
            }
        }
    }
    return true;
}

function history(gameNumber,move,time){
    const tbody = document.querySelector(".history tbody")
    const row = document.createElement("tr")
    row.innerHTML=`
        <td>${gameNumber}</td>
        <td>${move}</td>
        <td>${time}</td>    
    `;
    tbody.appendChild(row)
}


