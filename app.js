(() => {
  const boardElement = document.getElementById("board");
  const statusElement = document.getElementById("status");

  /** @type {(null | "X" | "O")[]} */
  const cells = Array(9).fill(null);
  let currentPlayer = "X";

  function updateStatus() {
    statusElement.textContent = `${currentPlayer}'s turn`;
  }

  function handleCellClick(index) {
    if (cells[index] !== null) {
      return;
    }

    cells[index] = currentPlayer;
    const button = boardElement.children[index];
    button.textContent = currentPlayer;
    button.dataset.mark = currentPlayer;
    button.disabled = true;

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

  createBoard();
  updateStatus();
})();
