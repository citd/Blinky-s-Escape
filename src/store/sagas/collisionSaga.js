import { takeEvery, select, put } from "redux-saga/effects";
import { GAME_STATUS } from "../../game/constants";
import blinkyCaughtPath from "../../assets/audio/blinkyCaught.mp3";
import {
  updateAvatarPosition,
  updateMonsterPosition,
  gameOver,
} from "../slices/gameSlice";

function playBlinkyCaughtSound() {
  if (typeof Audio === "undefined") return;

  const sound = new Audio(blinkyCaughtPath);
  sound.play().catch((error) => {
    if (error.name !== "AbortError" && error.name !== "NotAllowedError") {
      console.warn("Collision sound play failed:", error);
    }
  });
}

function* checkCollision() {
  const gameState = yield select((state) => state.game);

  if (gameState.status !== GAME_STATUS.PLAYING) {
    return;
  }

  const blinkyPos = gameState.avatarPosition;

  for (const monster of gameState.monsters) {
    if (blinkyPos.x === monster.x && blinkyPos.y === monster.y) {
      playBlinkyCaughtSound();

      yield put(gameOver());
      return;
    }
  }
}

export default function* collisionSaga() {
  yield takeEvery(updateAvatarPosition.type, checkCollision);
  yield takeEvery(updateMonsterPosition.type, checkCollision);
}
