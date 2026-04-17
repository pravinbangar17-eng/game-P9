import { useState } from 'react';
import Square from './components/Square';

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

function Board({ xIsNext, squares, onPlay }) {
  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo?.winner;
  const winningLine = winnerInfo?.line || [];
  
  const isDraw = !winner && squares.every((square) => square !== null);

  let status;
  let statusClass = "status";
  
  if (winner) {
    status = (
      <>
        Winner: <span className={`player-${winner.toLowerCase()} winner`}>{winner}</span>
      </>
    );
     statusClass += " winner-status";
  } else if (isDraw) {
    status = <span className="draw">It's a Draw!</span>;
  } else {
    const nextPlayer = xIsNext ? 'X' : 'O';
    status = (
      <>
        Next player: <span className={`player-${nextPlayer.toLowerCase()}`}>{nextPlayer}</span>
      </>
    );
  }

  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  return (
    <>
      <div className={statusClass}>{status}</div>
      <div className="board">
        {squares.map((square, i) => (
          <Square 
            key={i}
            value={square} 
            onClick={() => handleClick(i)} 
            isWinningSquare={winningLine.includes(i)}
          />
        ))}
      </div>
    </>
  );
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  function handlePlay(nextSquares) {
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="app-container">
      <h1>Tic Tac Toe</h1>
      <Board xIsNext={xIsNext} squares={squares} onPlay={handlePlay} />
      <button className="reset-btn" onClick={handleReset}>Restart Game</button>
    </div>
  );
}
