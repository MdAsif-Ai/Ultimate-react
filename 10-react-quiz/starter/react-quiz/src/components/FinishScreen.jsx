import { useQuiz } from "../contexts/Quizcontexts";

function FinishScreen() {
  const { points, maxPoints, highscore, dispatch } = useQuiz();
  const percent = (points / maxPoints) * 100;
  return (
    <>
      <p className="result">
        You Scored <strong>{points}</strong> out of {maxPoints} - (
        {Math.ceil(percent)}%)
      </p>
      <p className="highscore">Your Highest Score is {highscore}</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart
      </button>
    </>
  );
}

export default FinishScreen;
