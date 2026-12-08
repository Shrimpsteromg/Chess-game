var game = new Chess();

var board = Chessboard("board", {
    draggable: true,
    position: "start",

    onDragStart: function(source, piece) {

        if (game.game_over()) {
            return false;
        }

        if (
            (game.turn() === "w" && piece.search(/^b/) !== -1) ||
            (game.turn() === "b" && piece.search(/^w/) !== -1)
        ) {
            return false;
        }
    },

    onDrop: function(source, target) {

        var move = game.move({
            from: source,
            to: target,
            promotion: "q"
        });

        if (move === null) {
            return "snapback";
        }

        updateStatus();

        if (game.in_checkmate()) {

            setTimeout(function() {

                alert(
                    (game.turn() === "w" ? "Black" : "White")
                    + " wins by checkmate!"
                );

                game.reset();
                board.position("start");
                updateStatus();

            }, 500);
        }
    },

    onSnapEnd: function() {
        board.position(game.fen());
    }
});

function updateStatus() {

    var status;

    if (game.in_checkmate()) {
        status = "Checkmate!";
    }
    else if (game.in_draw()) {
        status = "Draw!";
    }
    else {
        status =
            (game.turn() === "w" ? "White" : "Black")
            + "'s turn";

        if (game.in_check()) {
            status += " - CHECK!";
        }
    }

    document.getElementById("status").innerHTML = status;
}

updateStatus();
