import { useState } from 'react';
import PageHero from '../components/PageHero';
import Quiz from '../components/Quiz';
import TiltCard from '../components/TiltCard';
import { CHALLENGES, type Challenge } from '../data/challenges';
import { usePageMeta } from '../hooks/usePageMeta';
import { readBest, saveBest } from '../lib/scores';

export default function ChallengesPage() {
  const [active, setActive] = useState<Challenge | null>(null);
  const [best, setBest] = useState(readBest);
  usePageMeta('Challenges', 'Short timed quizzes in aptitude, SQL, Java and Python, with an explanation for every answer.');

  const show = (challenge: Challenge | null) => {
    setActive(challenge);
    requestAnimationFrame(() => document.getElementById('challenge-area')?.scrollIntoView());
  };

  return (
    <>
      <PageHero title="Challenges" lead="Five questions against the clock, with an explanation after each one. Your best score is saved on this device." />
      <section className="section section--tight" id="challenge-area" aria-label="Challenges">
        <div className="container">
          {active ? (
            <Quiz key={active.id} challenge={active} onFinish={(score) => setBest(saveBest(active.id, score))} onExit={() => show(null)} />
          ) : (
            <ul className="card-grid card-grid--two">
              {CHALLENGES.map((challenge) => {
                const { id, title, icon: Icon, summary, seconds, questions } = challenge;
                return (
                  <TiltCard key={id}>
                    <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
                    <h2 className="card-title">{title}</h2>
                    <p className="muted">{summary}</p>
                    <p className="card-foot">
                      {questions.length} questions, {seconds / 60} minutes{best[id] !== undefined && `. Your best: ${best[id]}/${questions.length}`}
                    </p>
                    <button type="button" className="button button--primary" onClick={() => show(challenge)}>
                      Start<span className="sr-only"> {title}</span>
                    </button>
                  </TiltCard>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
