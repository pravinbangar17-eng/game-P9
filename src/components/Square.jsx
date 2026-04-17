export default function Square({ value, onClick, isWinningSquare }) {
  return (
    <button 
      className={`square ${isWinningSquare ? 'winning-square' : ''}`} 
      onClick={onClick}
      disabled={value !== null}
    >
      {value && <span className={`marker marker-${value}`}>{value}</span>}
    </button>
  );
}
