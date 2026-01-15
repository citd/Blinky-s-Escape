import { render, screen } from "@testing-library/react";
import StartScreen from "./StartScreen";
import { Provider } from "react-redux";
import store from "../../store/index";

describe("StartScreen component", () => {
  beforeEach(() => {
    render(
      <Provider store={store}>
        <StartScreen />
      </Provider>
    );
  });

  it("should display moving instructions", () => {
    const text = screen.getByText(/use arrow keys or wasd to move/i);
    expect(text).toBeInTheDocument();
  });

  it("should display game instructions", () => {
    const instructions = screen.getByText(
      /Help Blinky collect points while avoiding Pac-Man!/i
    );
    expect(instructions).toBeInTheDocument();
  });
});
