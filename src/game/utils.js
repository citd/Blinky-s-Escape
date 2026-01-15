import { BOARD_WIDTH, BOARD_HEIGHT } from "./constants";

export const getRandomPosition = () => {
  const x = Math.floor(Math.random() * BOARD_WIDTH);
  const y = Math.floor(Math.random() * BOARD_HEIGHT);

  return { x, y };
};

export const isValidPosition = (position) => {
  return (
    position.x >= 0 &&
    position.x < BOARD_WIDTH &&
    position.y >= 0 &&
    position.y < BOARD_HEIGHT
  );
};

export const isPositionOccupied = (
  position,
  collectibles,
  avatarPosition,
  ...monsters
) => {
  const collectibleCollision = collectibles.some(
    (collectible) =>
      collectible.x === position.x && collectible.y === position.y
  );

  const avatarCollision =
    avatarPosition.x === position.x && avatarPosition.y === position.y;

  const monsterCollision = monsters.some(
    (monster) => monster.x === position.x && monster.y === position.y
  );

  const occupied = collectibleCollision || avatarCollision || monsterCollision;

  return occupied;
};
