import { useSelector } from "react-redux";
import { BOARD_WIDTH, BOARD_HEIGHT, CELL_SIZE } from "../../game/constants";
import "./GameBoard.css";

const GameBoard = () => {
  const gameState = useSelector((state) => state.game);

  const boardStyle = {
    width: BOARD_WIDTH * CELL_SIZE,
    height: BOARD_HEIGHT * CELL_SIZE,
    gridTemplateColumns: `repeat(${BOARD_WIDTH}, ${CELL_SIZE}px)`,
    gridTemplateRows: `repeat(${BOARD_HEIGHT}, ${CELL_SIZE}px)`,
  };

  const gridCells = [];
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      gridCells.push({ x, y, id: `${x}-${y}` });
    }
  }

  return (
    <div className="game-board" style={boardStyle} data-testid="game-board">
      {gridCells.map((cell) => (
        <div key={cell.id} className="grid-cell" data-testid="grid-cell" />
      ))}

      <div
        className="avatar blinky"
        data-testid="avatar-blinky"
        style={{
          left: gameState.avatarPosition.x * CELL_SIZE + 2,
          top: gameState.avatarPosition.y * CELL_SIZE + 2,
        }}
      />

      {gameState.monsters.map((monster) => (
        <div
          key={monster.id}
          className="monster pacman"
          data-testid="monster"
          data-direction={monster.direction || "LEFT"}
          style={{
            left: (monster.subX || monster.x) * CELL_SIZE,
            top: (monster.subY || monster.y) * CELL_SIZE,
          }}
        />
      ))}

      {gameState.collectibles.map((collectible, index) => (
        <div
          key={index}
          className="collectible"
          data-testid="collectible"
          style={{
            left: collectible.x * CELL_SIZE + CELL_SIZE / 2 - 4,
            top: collectible.y * CELL_SIZE + CELL_SIZE / 2 - 4,
          }}
        />
      ))}
    </div>
  );
};

export default GameBoard;
