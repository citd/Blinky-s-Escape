import { createSlice } from "@reduxjs/toolkit";
import { getRandomPosition, isPositionOccupied } from "../../game/utils";
import {
  INITIAL_SCORE,
  BOARD_WIDTH,
  BOARD_HEIGHT,
  GAME_STATUS,
  INITIAL_AVATAR_SPEED,
  INITIAL_MONSTER_SPEED,
  SPEED_INCREMENT,
  SPEED_INCREASE_THRESHOLD,
  MAX_COLLECTIBLES,
  MS_PACMAN_ID,
} from "../../game/constants";

const initialState = {
  status: GAME_STATUS.MENU,
  score: INITIAL_SCORE,
  avatarPosition: { x: 2, y: 2, subX: 2, subY: 2 },
  monsters: [
    {
      id: 1,
      x: BOARD_WIDTH - 1,
      y: BOARD_HEIGHT - 1,
      subX: BOARD_WIDTH - 1,
      subY: BOARD_HEIGHT - 1,
      direction: "LEFT",
    },
  ],
  collectibles: [],
  avatarSpeed: INITIAL_AVATAR_SPEED,
  monsterSpeed: INITIAL_MONSTER_SPEED,
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    updateAvatarPosition: (state, action) => {
      const newPosition = action.payload;
      state.avatarPosition = {
        x: newPosition.x,
        y: newPosition.y,
        subX: newPosition.subX !== undefined ? newPosition.subX : newPosition.x,
        subY: newPosition.subY !== undefined ? newPosition.subY : newPosition.y,
      };
    },
    updateMonsterPosition: (state, action) => {
      const { id, ...position } = action.payload;
      const monsterIndex = state.monsters.findIndex(
        (monster) => monster.id === id
      );
      if (monsterIndex !== -1) {
        state.monsters[monsterIndex] = {
          ...state.monsters[monsterIndex],
          ...position,
          subX: position.x,
          subY: position.y,
        };
      }
    },
    updateScore: (state, action) => {
      const newScore = action.payload;
      state.score = newScore;

      if (newScore > 0 && newScore % SPEED_INCREASE_THRESHOLD === 0) {
        state.avatarSpeed += SPEED_INCREMENT;
      }
    },
    updateGameStatus: (state, action) => {
      state.status = action.payload;
    },
    addCollectible: (state, action) => {
      if (state.collectibles.length >= MAX_COLLECTIBLES) {
        return;
      }

      let attempts = 0;
      const maxAttempts = 50;
      let newPosition = action.payload;

      while (
        attempts < maxAttempts &&
        isPositionOccupied(
          newPosition,
          state.collectibles,
          state.avatarPosition,
          ...state.monsters
        )
      ) {
        newPosition = getRandomPosition();
        attempts++;
      }

      if (attempts < maxAttempts) {
        state.collectibles.push(newPosition);
      }
    },
    removeCollectible: (state, action) => {
      state.collectibles = state.collectibles.filter(
        (collectible, index) => index !== action.payload
      );
    },
    clearCollectibles: (state) => {
      state.collectibles = [];
    },
    addMonster: (state, action) => {
      if (state.monsters.length < 3) {
        const newMonster = {
          id: state.monsters.length + 1,
          x: action.payload.x,
          y: action.payload.y,
          subX: action.payload.x,
          subY: action.payload.y,
          direction: "LEFT",
        };
        state.monsters.push(newMonster);
      }
    },
    startGame: (state) => {
      state.status = GAME_STATUS.PLAYING;
      state.score = INITIAL_SCORE;
      state.avatarPosition = { x: 2, y: 2 };
      state.monsters = [
        {
          id: 1,
          x: BOARD_WIDTH - 1,
          y: BOARD_HEIGHT - 1,
          subX: BOARD_WIDTH - 1,
          subY: BOARD_HEIGHT - 1,
          direction: "LEFT",
        },
      ];
      state.collectibles = [];
    },

    gameOver: (state) => {
      state.status = GAME_STATUS.GAME_OVER;
    },

    returnToMenu: (state) => {
      state.status = GAME_STATUS.MENU;
    },
    addMsPacman: (state) => {
      if (state.monsters.length >= 3) {
        return;
      }

      const newMonster = {
        id: MS_PACMAN_ID,
        x: 0,
        y: 0,
        subX: 0,
        subY: 0,
        direction: "RIGHT",
        type: "MS_PACMAN",
      };

      state.monsters.push(newMonster);
    },
  },
});

export const {
  updateAvatarPosition,
  updateScore,
  updateMonsterPosition,
  updateGameStatus,
  updateSpeeds,
  addCollectible,
  removeCollectible,
  clearCollectibles,
  startGame,
  gameOver,
  returnToMenu,
  addMonster,
  addMsPacman,
} = gameSlice.actions;

export default gameSlice.reducer;
