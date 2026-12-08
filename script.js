var board = null;
var game = new Chess();

function onDragStart(source, piece) {

    if (game.game_over()) {
        return false;
    }

    if (
        (game.turn() === 'w' && piece.search(/^b/) !== -1) ||
        (game.turn() === 'b' && piece.search(/^w/) !== -1)
    ) {
        return false;
    }
}

function onDrop(source, target) {

    var move = game.move({
        from: source,
        to: target,
        promotion: 'q'
    });

    if (move === null) {
        return 'snapback';
    }

    updateStatus();
}

function onSnapEnd() {
    board.position(game.fen());
}

function updateStatus() {

    var moveColor = game.turn() === 'w' ? 'White' : 'Black';

    var status = '';

    if (game.in_checkmate()) {
        status = 'Game Over. ' + moveColor + ' is in checkmate.';
    } else if (game.in_draw()) {
        status = 'Game Over. Draw.';
    } else {
        status = moveColor + ' to move';

        if (game.in_check()) {
            status += ' (Check)';
        }
    }

    document.getElementById('status').innerHTML = status;
}

var config = {
    draggable: true,
    position: 'start',
    onDragStart: onDragStart,
    onDrop: onDrop,
    onSnapEnd: onSnapEnd
};

board = Chessboard('board', config);

document
    .getElementById('resetBtn')
    .addEventListener('click', function () {
        game.reset();
        board.start();
        updateStatus();
    });

updateStatus();
