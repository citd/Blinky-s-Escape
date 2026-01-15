import { takeEvery, put, select, delay, fork } from "redux-saga/effects";
import { updateAvatarPosition } from "../slices/gameSlice";
import { GAME_STATUS, BLINKY_MOVE_DELAY } from "../../game/constants";
import { KEY_PRESS } from "../actions/inputActions";

const keyToDirection = {
  ArrowUp: "UP",
  ArrowDown: "DOWN",
  ArrowLeft: "LEFT",
  ArrowRight: "RIGHT",
  KeyW: "UP",
  KeyS: "DOWN",
  KeyA: "LEFT",
  KeyD: "RIGHT",
};

let currentDirection = "RIGHT";
let movementTask = null;

function* handleKeyPress(action) {
  const { key } = action.payload;
  const newDirection = keyToDirection[key];

  if (newDirection) {
    currentDirection = newDirection;

    if (!movementTask || !movementTask.isRunning()) {
      movementTask = yield fork(continuousMovementSaga);
    }
  }
}

function* continuousMovementSaga() {
  while (true) {
    const gameState = yield select((state) => state.game);

    if (gameState.status !== GAME_STATUS.PLAYING) {
      break;
    }

    const currentPos = gameState.avatarPosition;
    const newPos = calculateNewPosition(currentPos, currentDirection);

    if (currentPos.x !== newPos.x || currentPos.y !== newPos.y) {
      yield put(updateAvatarPosition(newPos));
    }

    yield delay(BLINKY_MOVE_DELAY);
  }
}

function calculateNewPosition(currentPos, direction) {
  const { x, y } = currentPos;

  switch (direction) {
    case "UP":
      return { x, y: Math.max(0, y - 1) };
    case "DOWN":
      return { x, y: Math.min(14, y + 1) };
    case "LEFT":
      return { x: Math.max(0, x - 1), y };
    case "RIGHT":
      return { x: Math.min(19, x + 1), y };
    default:
      return currentPos;
  }
}

export default function* smoothMovementSaga() {
  yield takeEvery(KEY_PRESS, handleKeyPress);
}
