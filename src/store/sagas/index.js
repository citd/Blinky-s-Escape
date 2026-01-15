import { all } from "redux-saga/effects";
import smoothMovementSaga from "./smoothMovementSaga";
import collectionSaga from "./collectionSaga";
import monsterSaga from "./monsterSaga";
import collisionSaga from "./collisionSaga";
import msPacmanSaga from "./msPacmanSaga";

export default function* rootSaga() {
  yield all([
    smoothMovementSaga(),
    collectionSaga(),
    monsterSaga(),
    collisionSaga(),
    msPacmanSaga(),
  ]);
}
