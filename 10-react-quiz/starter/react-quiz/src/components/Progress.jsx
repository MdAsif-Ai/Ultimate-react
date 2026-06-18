import { useQuiz } from "../contexts/Quizcontexts";

function Progress() {
  const { index, answer, numQuestion, maxPoints, points } = useQuiz();
  return (
    <header className="progress">
      <progress max={numQuestion} value={index + Number(answer !== null)} />
      <p>
        Questions <strong>{index + 1}</strong>/{numQuestion}
      </p>
      <p>
        <strong>{points}</strong>/{maxPoints}
      </p>
    </header>
  );
}

export default Progress;
