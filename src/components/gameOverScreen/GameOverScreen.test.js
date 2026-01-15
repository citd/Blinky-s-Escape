import { render, screen } from "@testing-library/react";
import GameOverScreen from "./GameOverScreen";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import gameReducer from "../../store/slices/gameSlice";
import { GAME_STATUS } from "../../game/constants";

describe("GameOverScreen component", () => {
  const mockStore = configureStore({
    reducer: {
      game: gameReducer,
    },
    preloadedState: {
      game: {
        status: GAME_STATUS.GAME_OVER,
        score: 10,
        collectibles: [],
      },
    },
  });

  beforeEach(() => {
    render(
      <Provider store={mockStore}>
        <GameOverScreen />
      </Provider>
    );
  });

  it("should display a button to replay the game", () => {
    const replayBtn = screen.getByRole("button", { name: /play again/i });
    expect(replayBtn).toBeInTheDocument();
  });

  it("should display a button to go to the game's main menu", () => {
    const menuBtn = screen.getByRole("button", { name: /main menu/i });
    expect(menuBtn).toBeInTheDocument();
  });

  it("should display a 'game over' message", () => {
    const text = screen.getByRole("heading", { level: 1 });
    expect(text).toHaveTextContent(/game over/i);
  });

  it("should display the user's final score", () => {
    const score = screen.getByTestId("final-score");

    expect(score).toBeInTheDocument();
    expect(score).toHaveTextContent(/final score: 10/i);
  });
});
