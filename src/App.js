import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addCollectible } from "./store/slices/gameSlice";
import GameBoard from "./components/gameBoard/GameBoard";
import KeyboardHandler from "./components/keyboardHandler/KeyboardHandler";
import StartScreen from "./components/startScreen/StartScreen";
import GameOverScreen from "./components/gameOverScreen/GameOverScreen";
import { GAME_STATUS } from "./game/constants";
import "./App.css";
import { getRandomPosition, isPositionOccupied } from "./game/utils";

function App() {
  const gameState = useSelector((state) => state.game);
  const dispatch = useDispatch();

  useEffect(() => {
    if (
      gameState.status === GAME_STATUS.PLAYING &&
      gameState.collectibles.length === 0
    ) {
      let attempts = 0;
      let newPosition;
      const maxAttempts = 20;

      do {
        newPosition = getRandomPosition();
        attempts++;
      } while (
        attempts < maxAttempts &&
        isPositionOccupied(
          newPosition,
          [],
          gameState.avatarPosition,
          ...gameState.monsters
        )
      );

      if (attempts < maxAttempts) {
        dispatch(addCollectible(newPosition));
      } else {
        const fallbackPosition = { x: 10, y: 7 };
        dispatch(addCollectible(fallbackPosition));
      }
    }
  }, [
    gameState.status,
    gameState.collectibles.length,
    gameState.avatarPosition,
    gameState.monsters,
    dispatch,
  ]);

  const renderGameScreen = () => {
    switch (gameState.status) {
      case GAME_STATUS.MENU:
        return <StartScreen />;
      case GAME_STATUS.PLAYING:
        return (
          <>
            <KeyboardHandler />
            <div className="game-info">
              <p data-testid="score-display">Score: {gameState.score}</p>
              <p>Collect points and avoid Pac-Man!</p>
            </div>
            <GameBoard />
          </>
        );
      case GAME_STATUS.GAME_OVER:
        return <GameOverScreen />;
      default:
        return <StartScreen />;
    }
  };

  return (
    <div className="App">
      <h1>👻 Blinky's Escape 🟡</h1>
      {renderGameScreen()}
    </div>
  );
}

export default App;
