export default function TurnIndicator({ turn, onNextTurn }) {
  return (
    <>
      <p>Current Turn: {turn}</p>
      <button onClick={onNextTurn}>Next Turn</button>
    </>
  );
}
