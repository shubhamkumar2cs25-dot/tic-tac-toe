        // Selecting HTML elements
   const cells = document.querySelectorAll(".cell");
   const statusText = document.getElementById("status");
      const computerBtn = document.getElementById("computerBtn");
   const friendBtn = document.getElementById("friendBtn");
     const restartBtn = document.getElementById("restartBtn");
    const scoreXText = document.getElementById("scoreX");
   const scoreOText = document.getElementById("scoreO");
    const drawScoreText = document.getElementById("drawScore");
   // Game variables
   let board = ["", "", "", "", "", "", "", "", ""];
   let currentPlayer = "X";
   let gameActive = false;
   let gameMode = "";
   let scoreX = 0;
   let scoreO = 0;
        let draws = 0;
        // Winning combinations
        const winningConditions = [
            [0, 1, 2],
           [3, 4, 5],
           [6, 7, 8],
           [0, 3, 6],
           [1, 4, 7],
            [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
        // Start Computer Mode
        computerBtn.addEventListener("click", function () {
            gameMode = "computer";
            startGame();
        });
        // Start Friend Mode
        friendBtn.addEventListener("click", function () {
            gameMode = "friend";
            startGame();
        });
        // Start Game
        function startGame() {
            board = ["", "", "", "", "", "", "", "", ""];
            currentPlayer = "X";
            gameActive = true;
            cells.forEach(function (cell) {
                cell.textContent = "";
                cell.style.color = "";
            });
            statusText.textContent = "Player X's Turn";
        }
        // Handle Cell Click
        cells.forEach(function (cell) {
            cell.addEventListener("click", function () {
                const index = Number(cell.dataset.index);
                if (!gameActive || board[index] !== "") {
                    return;
                }
                makeMove(index, currentPlayer);
                if (!gameActive) {
                    return;
                }
                if (gameMode === "friend") {
                    currentPlayer = currentPlayer === "X" ? "O" : "X";
                    statusText.textContent = "Player " + currentPlayer + "'s Turn";
                } else {
                    currentPlayer = "O";
                    statusText.textContent = "Computer's Turn";
                    setTimeout(computerMove, 500);
                }
            });
        });
        // Make a Move
        function makeMove(index, player) {
            board[index] = player;
            cells[index].textContent = player;
            cells[index].style.color =
                player === "X" ? "#ff9633" : "#f5f0e8";
            checkWinner();
        }
        // Check Winner
        function checkWinner() {
            for (let condition of winningConditions) {
                const [a, b, c] = condition;
                if (
                    board[a] !== "" &&
                    board[a] === board[b] &&
                    board[b] === board[c]
                ) {
                    statusText.textContent = board[a] + " Wins!";
                    gameActive = false;
                    if (board[a] === "X") {
                        scoreX++;
                        scoreXText.textContent = scoreX;
                    } else {
                        scoreO++;
                        scoreOText.textContent = scoreO;
                    }
                    return;
                }
            }
            if (!board.includes("")) {
                statusText.textContent = "It's a Draw!";
                draws++;
                drawScoreText.textContent = draws;
                gameActive = false;
                return;
            }
        }
        // Computer Move - Medium AI
        function computerMove() {
            if (!gameActive) {
                return;
            }
            let move = findBestMove("O");
            // If computer cannot win, block player
            if (move === -1) {
                move = findBestMove("X");
            }
            // Take center if available
            if (move === -1 && board[4] === "") {
                move = 4;
            }
            // Take a corner if available
            if (move === -1) {
                let corners = [0, 2, 6, 8];
                let availableCorners = corners.filter(
                    index => board[index] === ""
                );
                if (availableCorners.length > 0) {
                    move = availableCorners[
                        Math.floor(Math.random() * availableCorners.length)
                    ];
                }
            }
            // Select any remaining empty cell
            if (move === -1) {
                let availableCells = board
                    .map((value, index) => value === "" ? index : -1)
                    .filter(index => index !== -1);
                if (availableCells.length > 0) {
                    move = availableCells[
                        Math.floor(Math.random() * availableCells.length)
                    ];
                }
            }
            if (move !== -1) {
                makeMove(move, "O");

                if (gameActive) {
                    currentPlayer = "X";
                    statusText.textContent = "Your Turn (X)";
                }
            }
        }
        // Find Winning or Blocking Move
        function findBestMove(player) {
            for (let condition of winningConditions) {
                const [a, b, c] = condition;
                let values = [board[a], board[b], board[c]];
                let count = values.filter(value => value === player).length;
                let emptyCount = values.filter(value => value === "").length;
                if (count === 2 && emptyCount === 1) {
                    if (board[a] === "") return a;
                    if (board[b] === "") return b;
                    if (board[c] === "") return c;
                }
            }
            return -1;
        }
        // Restart Game
        restartBtn.addEventListener("click", function () {
            if (gameMode !== "") {
                startGame();
            } else {
                statusText.textContent = "Choose Your Mode";
            }
        });