const game = new Chess();

const statusEl = document.getElementById('status');
const fenEl = document.getElementById('fen');
const pgnEl = document.getElementById('pgn');

function updateStatus() {
    let status = '';

    const moveColor = game.turn() === 'w' ? 'White' : 'Black';

    if (game.in_checkmate()) {
        status = `Game Over, ${moveColor} is in checkmate.`;
    } else if (game.in_draw()) {
        status = 'Game Over, Draw.';
    } else {
        status = `${moveColor} to move`;

        if (game.in_check()) {
            status += `, ${moveColor} is in check`;
        }
    }

    statusEl.textContent = status;
    fenEl.textContent = `FEN: ${game.fen()}`;
    pgnEl.textContent = `PGN: ${game.pgn()}`;
}

const board = Chessboard('board', {
    draggable: true,
    position: 'start',

    onDragStart: function(source, piece) {
        if (game.game_over()) return false;

        if (
            (game.turn() === 'w' && piece.search(/^b/) !== -1) ||
            (game.turn() === 'b' && piece.search(/^w/) !== -1)
        ) {
            return false;
        }
    },

    onDrop: function(source, target) {
        const move = game.move({
            from: source,
            to: target,
            promotion: 'q'
        });

        if (move === null) {
            return 'snapback';
        }

        updateStatus();
    },

    onSnapEnd: function() {
        board.position(game.fen());
    }
});

document.getElementById('resetBtn').addEventListener('click', () => {
    game.reset();
    board.start();
    updateStatus();
});

updateStatus();
