import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import App from "./App";
import gameReducer from "./store/slices/gameSlice";
import { GAME_STATUS } from "./game/constants";
import { configureStore } from "@reduxjs/toolkit";

describe("App component", () => {
  let startBtn;

  const mockStore = configureStore({
    reducer: {
      game: gameReducer,
    },
    preloadedState: {
      game: {
        status: GAME_STATUS.MENU,
        score: 0,
        collectibles: [],
      },
    },
  });

  beforeEach(() => {
    render(
      <Provider store={mockStore}>
        <App />
      </Provider>
    );
    startBtn = screen.getByRole("button", { name: /start game/i });
  });

  it("should render game start screen", () => {
    expect(startBtn).toBeInTheDocument();
  });

  it("should display the score", () => {
    fireEvent.click(startBtn);

    const score = screen.getByTestId("score-display");
    expect(score).toBeInTheDocument();
    expect(score).toHaveTextContent("Score: 0");
  });
});
