import { put, select, delay, fork } from "redux-saga/effects";
import { updateMonsterPosition } from "../slices/gameSlice";
import {
  GAME_STATUS,
  BOARD_WIDTH,
  BOARD_HEIGHT,
  MS_PACMAN_MOVE_DELAY,
  PACMAN_MOVE_DELAY,
} from "../../game/constants";

function* pacmanSaga() {
  while (true) {
    const gameState = yield select((state) => state.game);

    if (gameState.status === GAME_STATUS.PLAYING) {
      const monster = gameState.monsters.find((m) => m.id === 1);
      if (monster) {
        const blinkyPos = gameState.avatarPosition;

        const dx = blinkyPos.x - monster.x;
        const dy = blinkyPos.y - monster.y;

        let newX = monster.x;
        let newY = monster.y;
        let direction = monster.direction;

        if (Math.abs(dx) > Math.abs(dy)) {
          if (dx > 0 && monster.x < BOARD_WIDTH - 1) {
            newX = monster.x + 1;
            direction = "RIGHT";
          } else if (dx < 0 && monster.x > 0) {
            newX = monster.x - 1;
            direction = "LEFT";
          }
        } else {
          if (dy > 0 && monster.y < BOARD_HEIGHT - 1) {
            newY = monster.y + 1;
            direction = "DOWN";
          } else if (dy < 0 && monster.y > 0) {
            newY = monster.y - 1;
            direction = "UP";
          }
        }

        if (newX !== monster.x || newY !== monster.y) {
          yield put(
            updateMonsterPosition({
              id: 1,
              x: newX,
              y: newY,
              direction: direction,
            })
          );
        }
      }
    }

    yield delay(PACMAN_MOVE_DELAY);
  }
}

function* msPacmanSaga() {
  while (true) {
    const gameState = yield select((state) => state.game);

    if (gameState.status === GAME_STATUS.PLAYING) {
      const monster = gameState.monsters.find((m) => m.id === 2);
      if (monster) {
        const blinkyPos = gameState.avatarPosition;

        const dx = blinkyPos.x - monster.x;
        const dy = blinkyPos.y - monster.y;

        let newX = monster.x;
        let newY = monster.y;
        let direction = monster.direction;

        if (Math.abs(dx) > Math.abs(dy)) {
          if (dx > 0 && monster.x < BOARD_WIDTH - 1) {
            newX = monster.x + 1;
            direction = "RIGHT";
          } else if (dx < 0 && monster.x > 0) {
            newX = monster.x - 1;
            direction = "LEFT";
          }
        } else {
          if (dy > 0 && monster.y < BOARD_HEIGHT - 1) {
            newY = monster.y + 1;
            direction = "DOWN";
          } else if (dy < 0 && monster.y > 0) {
            newY = monster.y - 1;
            direction = "UP";
          }
        }

        if (newX !== monster.x || newY !== monster.y) {
          yield put(
            updateMonsterPosition({
              id: 2,
              x: newX,
              y: newY,
              direction: direction,
            })
          );
        }
      }
    }

    yield delay(MS_PACMAN_MOVE_DELAY);
  }
}

export default function* monsterSaga() {
  yield fork(pacmanSaga);
  yield fork(msPacmanSaga);
}
