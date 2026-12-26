import { Timer } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Challenge } from '../data/challenges';
import { ROUTES } from '../lib/routes';
import { Link } from 'react-router-dom';

interface QuizProps {
  challenge: Challenge;
  onFinish: (score: number) => void;
  onExit: () => void;
}

export default function Quiz({ challenge, onFinish, onExit }: QuizProps) {
  const { questions, seconds, title } = challenge;
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(seconds);
  const [finished, setFinished] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const question = questions[index];

  useEffect(() => {
    if (finished) return;
    const timer = setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, [finished]);

  useEffect(() => {
    if (left === 0 && !finished) {
      setFinished(true);
      onFinish(score);
    }
  }, [left, finished, score, onFinish]);

  // Each new question, and the result, is announced by moving focus to its heading.
  useEffect(() => heading.current?.focus({ preventScroll: true }), [index, finished]);

  const pick = (option: number) => {
    setPicked(option);
    if (option === question.answer) setScore(score + 1);
  };

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setPicked(null);
    } else {
      setFinished(true);
      onFinish(score);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setLeft(seconds);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="card quiz quiz--result">
        <h2 ref={heading} tabIndex={-1}>You scored {score} out of {questions.length}</h2>
        <p className="muted">
          {left === 0 ? 'Time ran out. ' : ''}
          {score === questions.length ? 'A clean sweep. Try another topic.' : 'Read up on the ones you missed, then have another go.'}
        </p>
        <div className="button-row">
          <button type="button" className="button button--primary" onClick={restart}>Try again</button>
          <button type="button" className="button button--outline" onClick={onExit}>All challenges</button>
          <Link to={ROUTES.freeLearning} className="text-link">Study the topics</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card quiz">
      <div className="quiz__bar">
        <span>{title}, question {index + 1} of {questions.length}</span>
        <span className="quiz__time" data-low={left <= 30}>
          <Timer size={18} aria-hidden="true" />
          <span className="sr-only">Time left </span>
          {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
        </span>
      </div>
      <progress value={index + (picked === null ? 0 : 1)} max={questions.length} aria-label="Progress" />
      <h2 ref={heading} tabIndex={-1}>{question.prompt}</h2>
      {question.code && <pre tabIndex={0}><code>{question.code}</code></pre>}
      <ul className="quiz__options">
        {question.options.map((option, position) => {
          const isAnswer = position === question.answer;
          const state = picked === null ? undefined : isAnswer ? 'right' : position === picked ? 'wrong' : 'other';
          return (
            <li key={option}>
              <button type="button" data-state={state} disabled={picked !== null} onClick={() => pick(position)}>
                {option}
                {state === 'right' && <span>Correct answer</span>}
                {state === 'wrong' && <span>Your answer</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="quiz__after" aria-live="polite">
        {picked !== null && (
          <>
            <p><strong>{picked === question.answer ? 'Correct.' : 'Not quite.'}</strong> {question.why}</p>
            <button type="button" className="button button--primary" onClick={next}>
              {index + 1 < questions.length ? 'Next question' : 'See my score'}
            </button>
          </>
        )}
      </div>
      <button type="button" className="text-link" onClick={onExit}>Leave this challenge</button>
    </div>
  );
}
