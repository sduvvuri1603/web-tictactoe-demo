(() => {
  const boardElement = document.getElementById("board");
  const statusElement = document.getElementById("status");
  const resetButton = document.getElementById("reset");

  const WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  /** @type {(null | "X" | "O")[]} */
  let cells = Array(9).fill(null);
  let currentPlayer = "X";
  /** @type {null | "X" | "O" | "draw"} */
  let gameResult = null;

  function getWinner() {
    for (const [a, b, c] of WIN_LINES) {
      const mark = cells[a];
      if (mark && mark === cells[b] && mark === cells[c]) {
        return mark;
      }
    }
    return null;
  }

  function isBoardFull() {
    return cells.every((cell) => cell !== null);
  }

  function updateStatus() {
    if (gameResult === "draw") {
      statusElement.textContent = "Draw!";
      return;
    }
    if (gameResult === "X" || gameResult === "O") {
      statusElement.textContent = `${gameResult} wins!`;
      return;
    }
    statusElement.textContent = `${currentPlayer}'s turn`;
  }

  function lockBoard() {
    for (const button of boardElement.children) {
      button.disabled = true;
    }
  }

  function handleCellClick(index) {
    if (gameResult !== null || cells[index] !== null) {
      return;
    }

    cells[index] = currentPlayer;
    const button = boardElement.children[index];
    button.textContent = currentPlayer;
    button.dataset.mark = currentPlayer;
    button.disabled = true;

    const winner = getWinner();
    if (winner) {
      gameResult = winner;
      lockBoard();
      updateStatus();
      return;
    }

    if (isBoardFull()) {
      gameResult = "draw";
      lockBoard();
      updateStatus();
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus();
  }

  function createBoard() {
    boardElement.replaceChildren();

    for (let index = 0; index < 9; index += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cell";
      button.setAttribute("role", "gridcell");
      button.setAttribute("aria-label", `Cell ${index + 1}`);
      button.addEventListener("click", () => handleCellClick(index));
      boardElement.appendChild(button);
    }
  }

  function resetGame() {
    cells = Array(9).fill(null);
    currentPlayer = "X";
    gameResult = null;
    createBoard();
    updateStatus();
  }

  resetButton.addEventListener("click", resetGame);

  createBoard();
  updateStatus();
})();
