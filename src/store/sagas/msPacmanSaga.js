import { takeEvery, select, put } from "redux-saga/effects";
import { updateScore, addMsPacman } from "../slices/gameSlice";
import { MS_PACMAN_SPAWN_SCORE } from "../../game/constants";
import { startGame } from "../slices/gameSlice";

let msPacmanSpawned = false;

function* checkMsPacmanSpawn(action) {
  const newScore = action.payload;

  if (newScore >= MS_PACMAN_SPAWN_SCORE && !msPacmanSpawned) {
    const gameState = yield select((state) => state.game);

    if (!gameState.monsters.some((monster) => monster.id === 2)) {
      yield put(addMsPacman());
      msPacmanSpawned = true;
    }
  }
}

function* resetOnGameStart() {
  msPacmanSpawned = false;
  yield;
}

export default function* msPacmanSaga() {
  yield takeEvery(updateScore.type, checkMsPacmanSpawn);
  yield takeEvery(startGame.type, resetOnGameStart);
}
