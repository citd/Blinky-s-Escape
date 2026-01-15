import { useDispatch, useSelector } from "react-redux";
import { startGame, returnToMenu } from "../../store/slices/gameSlice";
import "./GameOverScreen.css";

const GameOverScreen = () => {
  const dispatch = useDispatch();
  const score = useSelector((state) => state.game.score);

  return (
    <div className="game-over-screen">
      <div className="game-over-content">
        <h1>💀 GAME OVER 💀</h1>
        <p className="final-score" data-testid="final-score">
          Final Score: {score}
        </p>
        <div className="button-group">
          <button
            className="restart-button"
            onClick={() => dispatch(startGame())}
          >
            PLAY AGAIN
          </button>
          <button
            className="menu-button"
            onClick={() => dispatch(returnToMenu())}
          >
            MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverScreen;
