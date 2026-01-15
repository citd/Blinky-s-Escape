import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { keyPress } from "../../store/actions/inputActions";
import { GAME_STATUS } from "../../game/constants";

const KeyboardHandler = () => {
  const dispatch = useDispatch();
  const gameStatus = useSelector((state) => state.game.status);

  useEffect(() => {
    if (gameStatus !== GAME_STATUS.PLAYING) {
      return;
    }

    const handleKeyDown = (event) => {
      const movementKeys = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "KeyW",
        "KeyA",
        "KeyS",
        "KeyD",
      ];

      if (movementKeys.includes(event.code)) {
        event.preventDefault();
        dispatch(keyPress(event.code));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatch, gameStatus]);

  return null;
};

export default KeyboardHandler;
