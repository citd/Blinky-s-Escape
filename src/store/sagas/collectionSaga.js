import { takeEvery, select, put, delay } from "redux-saga/effects";
import { getRandomPosition } from "../../game/utils";
import { POINTS_PER_COLLECTIBLE } from "../../game/constants";
import collectionSoundPath from "../../assets/audio/collection.mp3";
import {
  updateAvatarPosition,
  updateScore,
  removeCollectible,
  addCollectible,
} from "../slices/gameSlice";

function playCollectionSound() {
  if (typeof Audio === "undefined") return;

  const sound = new Audio(collectionSoundPath);
  sound.play().catch((error) => {
    if (error.name !== "AbortError" && error.name !== "NotAllowedError") {
      console.warn("Collision sound play failed:", error);
    }
  });
}

function* checkCollection(action) {
  const newPosition = action.payload;
  const gameState = yield select((state) => state.game);

  if (gameState.collectibles.length > 0) {
    const collectible = gameState.collectibles[0];

    if (collectible.x === newPosition.x && collectible.y === newPosition.y) {
      yield put(removeCollectible(0));

      playCollectionSound();

      const newScore = gameState.score + POINTS_PER_COLLECTIBLE;
      yield put(updateScore(newScore));

      yield delay(200);
      const newCollectiblePosition = getRandomPosition();
      yield put(addCollectible(newCollectiblePosition));
    }
  }
}

export default function* collectionSaga() {
  yield takeEvery(updateAvatarPosition.type, checkCollection);
}
