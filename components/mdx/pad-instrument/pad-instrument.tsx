"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import { belleza } from "@/app/fonts/belleza";
import { routedGothic } from "@/app/fonts/routed-gothic";
import type { PadBands } from "../pad-cube/pad-values";
import type { drawResult, ResultOrbit } from "./pad-result-plot";
import type { mountResultLighting } from "./pad-result-lighting";
import { CHOICES, PAIRS, PART_COUNT, PART_SIZE, SCORE_UNITS, RESULT_AXES, moodFor, scoreAnswers, signedScore } from "./pad-questions";
import styles from "./pad-instrument.module.css";

type Stage = "intro" | "questions" | "result";
const noAnswers = () => PAIRS.map(() => null);

function ResultPlot({ scores }: { scores: PadBands }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const shadeCanvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [orbit, setOrbit] = useState<ResultOrbit>({ yaw: 0, tilt: 0 });
  const [plot, setPlot] = useState<{ draw: typeof drawResult; lighting: ReturnType<typeof mountResultLighting> } | null>(null);
  const controls = useId();

  useEffect(() => {
    let cancelled = false;
    let lighting: ReturnType<typeof mountResultLighting> = null;
    Promise.all([import("./pad-result-plot"), import("./pad-result-lighting")]).then(([plotModule, lightModule]) => {
      if (cancelled || !shadeCanvas.current) return;
      try {
        lighting = lightModule.mountResultLighting(shadeCanvas.current);
      } catch (error) {
        console.warn("Could not initialize PAD lighting", error);
      }
      setPlot({ draw: plotModule.drawResult, lighting });
    }).catch((error) => console.error("Could not draw the PAD result", error));
    return () => {
      cancelled = true;
      lighting?.dispose();
    };
  }, []);

  useEffect(() => {
    if (!plot) return;
    const frame = requestAnimationFrame(() => {
      if (!canvas.current) return;
      plot.lighting?.render(scores, orbit);
      plot.draw(canvas.current, scores, orbit, Boolean(plot.lighting));
    });
    return () => cancelAnimationFrame(frame);
  }, [plot, scores, orbit]);

  function rotate(dx: number, dy: number) {
    setOrbit(({ yaw, tilt }) => ({
      yaw: yaw - dx * 0.012,
      tilt: Math.min(0.3, Math.max(-0.78, tilt + dy * 0.008)),
    }));
  }

  function pointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (event.button !== 0 || drag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function pointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const previous = drag.current;
    if (previous?.id !== event.pointerId) return;
    rotate(event.clientX - previous.x, event.clientY - previous.y);
    drag.current = { id: previous.id, x: event.clientX, y: event.clientY };
  }

  return (
    <figure className={styles.plot}>
      <div className={styles.plotLayers}>
        <canvas ref={shadeCanvas} width={1380} height={1131} className={styles.plotShade} aria-hidden="true" />
        <canvas ref={canvas} width={920} height={754} role="img" tabIndex={0}
          aria-label={`Mood position in the PAD cube. Pleasure ${signedScore(scores.valence)}, arousal ${signedScore(scores.arousal)}, dominance ${signedScore(scores.dominance)}.`}
          aria-describedby={controls}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onLostPointerCapture={(event) => { if (drag.current?.id === event.pointerId) drag.current = null; }}
          onKeyDown={(event) => {
            switch (event.key) {
              case "ArrowLeft": rotate(-18, 0); break;
              case "ArrowRight": rotate(18, 0); break;
              case "ArrowUp": rotate(0, -12); break;
              case "ArrowDown": rotate(0, 12); break;
              case "Home": setOrbit({ yaw: 0, tilt: 0 }); break;
              default: return;
            }
            event.preventDefault();
          }}
        />
      </div>
      <figcaption id={controls}>
        Drag or use the arrow keys to rotate.
        <span className={styles.plotExplanation}> The dark sphere marks your position, with projections on the floor and walls.</span>
      </figcaption>
    </figure>
  );
}

function Results({ scores: initialScores, restart, heading }: { scores: PadBands; restart: () => void; heading: React.Ref<HTMLHeadingElement> }) {
  const [scores, setScores] = useState(initialScores);
  const descriptors = RESULT_AXES.map(({ axis, low, high }) => scores[axis] === 0 ? null : scores[axis] < 0 ? low : high);
  const words = descriptors.filter((word): word is NonNullable<typeof word> => word !== null);
  const description = new Intl.ListFormat("en-GB").format(words);
  return (
    <>
      <div className={styles.resultHeading}>
        <h1 ref={heading} tabIndex={-1}>{moodFor(scores)}</h1>
        {description && <p className={styles.subtitle}>{description[0].toUpperCase() + description.slice(1)}.</p>}
      </div>
      <div className={styles.resultGrid}>
        <ResultPlot scores={scores} />
        <div className={styles.readings}>
          {RESULT_AXES.map(({ axis, name, low, high }) => {
            const score = scores[axis];
            const magnitude = Math.abs(score);
            const strength = magnitude >= 0.75 ? "Strongly" : magnitude >= 0.5 ? "Clearly" : "Somewhat";
            return (
              <section key={axis} className={styles.reading} data-axis={axis} aria-label={name}>
                <div className={styles.readingHeader}>
                  <h2 className={styles.kicker}>{name}</h2>
                </div>
                <div className={styles.scale}>
                  <span className={styles.scaleMidpoint} aria-hidden="true" />
                  <input type="range" min={-SCORE_UNITS} max={SCORE_UNITS} step={1}
                    value={Math.round(score * SCORE_UNITS)}
                    aria-label={name}
                    aria-valuetext={signedScore(score)}
                    onChange={(event) => {
                      const value = event.currentTarget.valueAsNumber / SCORE_UNITS;
                      setScores((previous) => ({ ...previous, [axis]: value }));
                    }}
                  />
                </div>
                <div className={styles.scaleEnds} aria-hidden="true"><span>{low}</span><span>{high}</span></div>
                <p>{score === 0 ? "At the midpoint" : `${strength} ${score < 0 ? low : high}`}</p>
              </section>
            );
          })}
        </div>
      </div>
      <div className={`${styles.actions} ${styles.resultActions}`}>
        <button type="button" className={styles.secondary} onClick={restart}>Start again</button>
      </div>
    </>
  );
}

export function PadInstrument({ children }: { children?: ReactNode }) {
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const [stage, setStage] = useState<Stage>("intro");
  const [part, setPart] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(noAnswers);
  const focusHeading = useRef(false);
  const start = part * PART_SIZE;
  const marked = answers.slice(start, start + PART_SIZE).filter((answer) => answer !== null).length;
  const scores = stage === "result" ? scoreAnswers(answers) : null;

  useEffect(() => {
    if (focusHeading.current) {
      focusHeading.current = false;
      heading.current?.focus();
    }
  }, [stage, part]);

  function changeStage(next: Stage, nextPart = 0) {
    focusHeading.current = true;
    setPart(nextPart);
    setStage(next);
  }

  return (
    <article className={`${styles.instrument} ${routedGothic.variable} ${belleza.variable}`}>
      {children}
      {stage === "intro" && (
        <div className={styles.intro}>
          <div className={styles.hero}>
            <h1 ref={heading} tabIndex={-1}>How are<br />you doing?</h1>
            <p className={styles.subtitle}>A reading of your present state on three basic dimensions of feeling</p>
          </div>
          <div className={`${styles.actions} ${styles.introActions}`}>
            <p>Three short parts, six pairs each. It takes about two minutes. There are no right answers. Go with your first impression.</p>
            <button type="button" className={styles.primary} onClick={() => changeStage("questions")}>Begin</button>
          </div>
        </div>
      )}

      {stage === "questions" && (
        <form className={styles.questionnaire} onSubmit={(event) => {
          event.preventDefault();
          if (marked !== PART_SIZE) return;
          if (part + 1 === PART_COUNT) changeStage("result");
          else changeStage("questions", part + 1);
        }}>
          <p className={styles.kicker}>{RESULT_AXES[part].name}</p>
          <h1 ref={heading} tabIndex={-1}>Picture where you are right now.</h1>
          <p className={styles.instructions}>For each pair, mark the circle nearer the word that describes how you feel. The middle circle means neither word, or both equally.</p>

          <div className={styles.ruler} aria-hidden="true">
            <span />
            {CHOICES.map((score) => <span key={score}>{Math.abs(score)}</span>)}
            <span />
          </div>
          {PAIRS.slice(start, start + PART_SIZE).map(([, left, right], offset) => {
            const index = start + offset;
            const name = `${id}-${index}`;
            return (
              <div key={index} className={styles.question} role="radiogroup" aria-label={`${left} or ${right}`}>
                <span className={styles.leftWord}>{left}</span>
                {CHOICES.map((score) => (
                  <label key={score} className={styles.radio}>
                    <input
                      name={name}
                      type="radio"
                      value={score}
                      checked={answers[index] === score}
                      aria-label={score === 0 ? "0, middle" : `${Math.abs(score)} toward ${score < 0 ? left : right}`}
                      onChange={() => setAnswers((current) => current.map((value, i) => i === index ? score : value))}
                    />
                  </label>
                ))}
                <span className={styles.rightWord}>{right}</span>
              </div>
            );
          })}
          <div className={`${styles.actions} ${styles.questionActions}`}>
            <button type="button" className={styles.secondary} onClick={() => part === 0 ? changeStage("intro") : changeStage("questions", part - 1)}>Back</button>
            <span role="status">{marked} of {PART_SIZE} marked</span>
            <button type="submit" className={styles.primary} disabled={marked !== PART_SIZE}>{part + 1 === PART_COUNT ? "See result" : "Next"}</button>
          </div>
        </form>
      )}

      {scores && <Results scores={scores} heading={heading} restart={() => {
        setAnswers(noAnswers());
        changeStage("intro");
      }} />}

      <footer className={styles.source}>
        After Albert Mehrabian, <cite>Basic Dimensions for a General Psychological Theory</cite> (1980).
      </footer>
    </article>
  );
}
