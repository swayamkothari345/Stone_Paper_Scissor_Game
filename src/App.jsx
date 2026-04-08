import { useState } from "react";

function App() {
  const emoji = {
    Rock: "🪨",
    Paper: "📄",
    Scissor: "✂️",
  };

  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ user: 0, computer: 0 });
  const [rounds, setRounds] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);

  function generateMove() {
    const moves = ["Rock", "Paper", "Scissor"];
    return moves[Math.floor(Math.random() * 3)];
  }

  function decideWinner(user, comp) {
    if (user === comp) return "Draw";

    if (
      (user === "Rock" && comp === "Scissor") ||
      (user === "Paper" && comp === "Rock") ||
      (user === "Scissor" && comp === "Paper")
    ) {
      return "You Win";
    } else {
      return "Computer Wins";
    }
  }

  function handleClick(move) {
    const compMove = generateMove();
    const gameResult = decideWinner(move, compMove);

    setUserMove(move);
    setComputerMove(compMove);
    setResult(gameResult);
    setRounds((prev) => prev + 1);

    // Score update
    if (gameResult === "You Win") {
      setScore((prev) => ({ ...prev, user: prev.user + 1 }));
      setStreak((prev) => prev + 1);
    } else if (gameResult === "Computer Wins") {
      setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
      setStreak(0);
    }

    // History update
    setHistory((prev) => [
      ...prev,
      { user: move, computer: compMove, result: gameResult },
    ]);
  }

  function resetGame() {
    setUserMove("");
    setComputerMove("");
    setResult("");
    setScore({ user: 0, computer: 0 });
    setRounds(0);
    setStreak(0);
    setHistory([]);
  }

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>

      <h2>
        Computer : You
      </h2>

      <h3>{result}</h3>

      <h3>
        Score → You: {score.user} | Computer: {score.computer}
      </h3>

      <h4>Rounds Played: {rounds}</h4>
      <h4>Win Streak: {streak}</h4>

      <div style={{ margin: "20px" }}>
        <button onClick={() => handleClick("Rock")}>🪨</button>
        <button onClick={() => handleClick("Paper")}>📄</button>
        <button onClick={() => handleClick("Scissor")}>✂️</button>
      </div>

      <button onClick={resetGame}>🔄 Reset Game</button>

      <h3>Move History</h3>
      <ul>
        {history.map((item, index) => (
          <li key={index}>
            You: {emoji[item.user]} | Computer: {emoji[item.computer]} → {item.result}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;