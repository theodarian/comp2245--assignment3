document.addEventListener('DOMContentLoaded', () => {
    const allDivs = Array.from(document.querySelectorAll('div'));
    let board = allDivs.find(el => el.querySelectorAll(':scope > div').length === 9);
    board = board || document.getElementById('game-board') || document.getElementById('board') || document.querySelector('.board') || document.querySelector('.game-board') || document.querySelector('#game');
    if (!board) return;
    const squares = board.querySelectorAll(':scope > div');

    const statusDiv = document.getElementById('status') || document.querySelector('#status');
    const initialStatus = statusDiv ? statusDiv.textContent : '';

    const boardState = Array(squares.length).fill(null);
    let currentPlayer = 'X';
    let gameOver = false;

    const winningLines = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    function checkWinner() {
        for (const [a,b,c] of winningLines) {
            const v = boardState[a];
            if (v && v === boardState[b] && v === boardState[c]) {
                return v;
            }
        }
        return null;
    }

    function announceWinner(winner) {
        if (!statusDiv) return;
        statusDiv.textContent = `Congratulations! ${winner} is the Winner!`;
        statusDiv.classList.add('you-won');
    }

    function resetGame() {
        boardState.fill(null);
        squares.forEach(s => {
            s.textContent = '';
            s.classList.remove('X', 'O');
        });
        currentPlayer = 'X';
        gameOver = false;
        if (statusDiv) {
            statusDiv.textContent = initialStatus;
            statusDiv.classList.remove('you-won');
        }
    }

    // Find likely New Game button (by id/class or button text)
    const newGameBtn = document.getElementById('new') ||
                       document.getElementById('new-game') ||
                       document.getElementById('newGame') ||
                       document.querySelector('.new-game') ||
                       document.querySelector('button[data-action="new"]') ||
                       Array.from(document.querySelectorAll('button')).find(b => /new\s*game/i.test(b.textContent));

    if (newGameBtn) {
        newGameBtn.addEventListener('click', resetGame);
    }

    squares.forEach((s, i) => {
        s.classList.add('square');

        s.addEventListener('click', () => {
            if (gameOver) return;
            if (boardState[i]) return;

            s.textContent = currentPlayer;
            s.classList.add(currentPlayer);
            boardState[i] = currentPlayer;

            const winner = checkWinner();
            if (winner) {
                gameOver = true;
                announceWinner(winner);
                return;
            }

            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        });
    });
});