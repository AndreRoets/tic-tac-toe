// Tic Tac Toe
// Made for GitHub portfolio demos
// Usage:
// 1. Open index.html in a browser
// 2. Click squares to play vs a friend (local two-player)
// 3. Check status text below the board
// 4. Hit Reset to start over

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

// game state
let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;

// create 9 clickable cells
function initBoard() {
  boardEl.innerHTML = '';
  board.forEach((val, idx) => {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = idx;
    cell.textContent = val;
    cell.addEventListener('click', onCellClick);
    boardEl.appendChild(cell);
  });
}
initBoard();

function onCellClick(e) {
  const idx = e.target.dataset.index;
  if (board[idx] !== '' || gameOver) return;

  board[idx] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin(currentPlayer)) {
    statusEl.textContent = `Player ${currentPlayer} wins 🎉`;
    highlightWin();
    gameOver = true;
    return;
  }

  if (board.every(v => v !== '')) {
    statusEl.textContent = "It's a draw 😅";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWin(player) {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diags
  ];
  return wins.some(pattern =>
    pattern.every(idx => board[idx] === player)
  );
}

// add a glow style to the winning cells
function highlightWin() {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  wins.forEach(pattern => {
    if (pattern.every(idx => board[idx] === currentPlayer)) {
      [...boardEl.children].forEach((cell, cellIdx) => {
        if (pattern.includes(cellIdx)) {
          cell.style.background = 'rgba(16,185,129,.15)';
          cell.style.boxShadow = '0 10px 24px rgba(16,185,129,.4)';
          cell.style.color = '#34d399';
        }
      });
    }
  });
}

resetBtn.addEventListener('click', () => {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  statusEl.textContent = "Player X's turn";
  initBoard();
});
