import { useState } from "react";

import PlayerInput from "./components/PlayerInput";
import TurnIndicator from "./components/TurnIndicator";

function App() {
  const [playerInput, setPlayerInput] = useState({
    X: "Player 1",
    O: "Player 2",
  });

  const [turn, setTurn] = useState("X");

  function handleInput(symbol, event) {
    setPlayerInput((prev) => ({
      ...prev,
      [symbol]: event.target.value,
    }));
  }

  function handleTurn() {
    setTurn((prev) => (prev === "X" ? "O" : "X"));
  }

  return (
    <>
      <PlayerInput
        value={playerInput.X}
        symbol="X"
        onChange={(event) => handleInput("X", event)}
      />

      <PlayerInput
        value={playerInput.O}
        symbol="O"
        onChange={(event) => handleInput("O", event)}
      />

      <TurnIndicator turn={turn} onNextTurn={handleTurn} />
    </>
  );
}

export default App;
