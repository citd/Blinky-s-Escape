import { useDispatch } from "react-redux";
import { startGame } from "../../store/slices/gameSlice";
import "./StartScreen.css";

const StartScreen = () => {
  const dispatch = useDispatch();

  return (
    <div className="start-screen">
      <div className="start-content">
        <h1>👻 Blinky's Escape 🟡</h1>
        <p>Help Blinky collect points while avoiding Pac-Man!</p>
        <button className="start-button" onClick={() => dispatch(startGame())}>
          START GAME
        </button>
        <div className="controls">
          <h3>Controls:</h3>
          <p>Use Arrow Keys or WASD to move</p>
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
