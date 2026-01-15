import { render, screen } from "@testing-library/react";
import { useSelector } from "react-redux";
import GameBoard from "./GameBoard";

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

jest.mock("../../game/constants", () => ({
  BOARD_WIDTH: 20,
  BOARD_HEIGHT: 20,
  CELL_SIZE: 30,
}));

describe("GameBoard", () => {
  const mockGameState = {
    avatarPosition: { x: 5, y: 5 },
    monsters: [
      { id: 1, x: 10, y: 10, direction: "LEFT" },
      { id: 2, x: 15, y: 15, direction: "RIGHT" },
    ],
    collectibles: [{ x: 3, y: 3 }],
  };

  beforeEach(() => {
    useSelector.mockImplementation((selector) =>
      selector({ game: mockGameState })
    );
    render(<GameBoard />);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should render the game board with correct dimensions", () => {
    const gameBoard = screen.getByTestId("game-board");
    expect(gameBoard).toHaveStyle({
      width: `${20 * 30}px`,
      height: `${20 * 30}px`,
    });
  });

  it("should render all grid cells", () => {
    const gridCells = screen.getAllByTestId("grid-cell");
    expect(gridCells).toHaveLength(20 * 20);
  });

  it("should render the avatar at the correct position", () => {
    const avatar = screen.getByTestId("avatar-blinky");
    expect(avatar).toHaveStyle({
      left: `${5 * 30 + 2}px`,
      top: `${5 * 30 + 2}px`,
    });
  });

  it("should render the monster with correct positions and directions", () => {
    const monsters = screen.getAllByTestId("monster");
    expect(monsters).toHaveLength(2);

    expect(monsters[0]).toHaveStyle({
      left: `${10 * 30}px`,
      top: `${10 * 30}px`,
    });
    expect(monsters[0]).toHaveAttribute("data-direction", "LEFT");
  });

  it("should render exactly one collectible", () => {
    const collectibles = screen.getAllByTestId("collectible");
    expect(collectibles).toHaveLength(1);
  });
});
