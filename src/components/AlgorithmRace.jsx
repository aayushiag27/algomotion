import { useEffect, useMemo, useState } from "react";
import "./AlgorithmRace.css";

const ALGORITHMS = [
  { id: "bubble", name: "Bubble Sort", color: "bubble" },
  { id: "selection", name: "Selection Sort", color: "selection" },
  { id: "insertion", name: "Insertion Sort", color: "insertion" },
];

const INITIAL_ARRAY = [42, 18, 65, 29, 83, 11, 54, 36];

function buildRaceSteps(input, type) {
  const arr = [...input];
  const frames = [];
  let comparisons = 0;
  let swaps = 0;

  const save = (active = [], swapping = []) => {
    frames.push({
      array: [...arr],
      active: [...active],
      swapping: [...swapping],
      comparisons,
      swaps,
    });
  };

  save();

  if (type === "bubble") {
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        comparisons++;
        save([j, j + 1]);

        if (arr[j] > arr[j + 1]) {
          swaps++;
          save([], [j, j + 1]);
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          save();
        }
      }
    }
  }

  if (type === "selection") {
    for (let i = 0; i < arr.length - 1; i++) {
      let min = i;

      for (let j = i + 1; j < arr.length; j++) {
        comparisons++;
        save([min, j]);

        if (arr[j] < arr[min]) {
          min = j;
        }
      }

      if (min !== i) {
        swaps++;
        save([], [i, min]);
        [arr[i], arr[min]] = [arr[min], arr[i]];
        save();
      }
    }
  }

  if (type === "insertion") {
    for (let i = 1; i < arr.length; i++) {
      let j = i;

      while (j > 0) {
        comparisons++;
        save([j - 1, j]);

        if (arr[j - 1] > arr[j]) {
          swaps++;
          save([], [j - 1, j]);
          [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
          save();
          j--;
        } else {
          break;
        }
      }
    }
  }

  save(arr.map((_, index) => index));
  return frames;
}
function AlgorithmLane({ algorithm, frame, totalSteps, progress, isFinished }) {
  return (
    <article className={`race-lane ${algorithm.color}`}>
      <div className="race-lane-heading">
        <div>
          <span className="race-lane-label">ALGORITHM</span>
          <h3>{algorithm.name}</h3>
        </div>

        <span className={`race-lane-status ${isFinished ? "finished" : ""}`}>
          {isFinished ? "FINISHED" : progress === 0 ? "READY" : "RUNNING"}
        </span>
      </div>

      <div className="race-lane-progress">
        <div>
          <span>RACE PROGRESS</span>
          <strong>{progress}%</strong>
        </div>
        <div className="race-lane-track">
          <div style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="race-bars">
        {frame.array.map((value, index) => {
          let className = "race-bar";

          if (frame.swapping.includes(index)) {
            className += " is-swapping";
          } else if (frame.active.includes(index)) {
            className += " is-active";
          }

          return (
            <div className="race-bar-column" key={index}>
              <div className={className} style={{ height: `${value}%` }}>
                <span>{value}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="race-lane-stats">
        <div>
          <span>COMPARISONS</span>
          <strong>{frame.comparisons}</strong>
        </div>
        <div>
          <span>SWAPS</span>
          <strong>{frame.swaps}</strong>
        </div>
        <div>
          <span>VISUAL STEPS</span>
          <strong>{Math.min(progress === 100 ? totalSteps : Math.round((progress / 100) * totalSteps), totalSteps)}/{totalSteps}</strong>
        </div>
      </div>
    </article>
  );
}

export default function AlgorithmRace() {
  const [array, setArray] = useState(INITIAL_ARRAY);
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(250);
  const [playing, setPlaying] = useState(false);

  const races = useMemo(
    () =>
      ALGORITHMS.map((algorithm) => ({
        ...algorithm,
        frames: buildRaceSteps(array, algorithm.id),
      })),
    [array]
  );

  const maxSteps = Math.max(...races.map((race) => race.frames.length));
  const finished = races.every(
    (race) => step >= race.frames.length - 1
  );

  useEffect(() => {
    if (!playing) return;

    if (finished) {
      setPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      setStep((current) => current + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [playing, step, speed, finished]);

  function resetRace() {
    setPlaying(false);
    setStep(0);
  }

  function generateArray() {
    setPlaying(false);
    setStep(0);
    setArray(
      Array.from(
        { length: 8 },
        () => Math.floor(Math.random() * 80) + 10
      )
    );
  }

  const liveResults = races.map((race) => {
  const frame = race.frames[
    Math.min(step, race.frames.length - 1)
  ];

  return {
    name: race.name,
    comparisons: frame.comparisons,
    swaps: frame.swaps,
  };
});

const finalResults = races.map((race) => {
  const frame = race.frames[race.frames.length - 1];

  return {
    name: race.name,
    comparisons: frame.comparisons,
    swaps: frame.swaps,
  };
});

const bestComparisons = Math.min(
  ...finalResults.map((result) => result.comparisons)
);

const comparisonLeaders = finalResults.filter(
  (result) => result.comparisons === bestComparisons
);

const bestSwaps = Math.min(
  ...comparisonLeaders.map((result) => result.swaps)
);

const winners = comparisonLeaders
  .filter((result) => result.swaps === bestSwaps)
  .map((result) => result.name);

const displayResults = finished ? finalResults : liveResults;

  
  return (
    <section className="race-section" id="race">
      <div className="race-heading">
        <div>
          <span className="section-number">03 / THE ALGORITHM ARENA</span>
          <h2>Let them race.</h2>
          <p>
            Same array. Three approaches. Watch how their operations differ.
          </p>
        </div>
        <span className="race-stamp">SAME INPUT · DIFFERENT LOGIC</span>
      </div>

      <div className="race-toolbar">
        <div className="race-input-label">
          <span>SHARED ARRAY</span>
          <strong>{array.join(" · ")}</strong>
        </div>

        <div className="race-actions">
          <button onClick={generateArray}>↻ New array</button>
          <button onClick={resetRace}>Reset</button>
          <button
            className="race-play"
            onClick={() => {
              if (finished) setStep(0);
              setPlaying(!playing);
            }}
          >
            {playing ? "Ⅱ Pause" : finished ? "↻ Race again" : "▶ Start race"}
          </button>
        </div>
      </div>

      <div className="race-speed">
        <label htmlFor="race-speed">ANIMATION SPEED</label>
        <input
          id="race-speed"
          type="range"
          min="60"
          max="600"
          step="20"
          value={660 - speed}
          onChange={(event) => setSpeed(660 - Number(event.target.value))}
        />
      </div>

      <div className="race-lanes">
        {races.map((race) => {
  const lastStep = race.frames.length - 1;
  const currentIndex = Math.min(step, lastStep);
  const frame = race.frames[currentIndex];
  const progress = Math.round((currentIndex / lastStep) * 100);

  return (
    <AlgorithmLane
      key={race.id}
      algorithm={race}
      frame={frame}
      totalSteps={lastStep}
      progress={progress}
      isFinished={currentIndex === lastStep}
    />
  );
})}
      </div>

      <div className="race-results">
        <span className="section-number">THE SCORECARD</span>
        <h3>Every move counts.</h3>

       <div className="race-result-grid">
  {displayResults.map((result) => (
    <div className="race-result" key={result.name}>
      <span>{result.name}</span>
      <strong>{result.comparisons}</strong>
      <small>total comparisons</small>
      <small>{result.swaps} swaps</small>

      {finished && winners.includes(result.name) && (
        <em>🏆 Race winner</em>
      )}
    </div>
  ))}
</div>

        <p className="race-footnote">
          Final operation counts are shown in the scorecard. Animation steps
          are illustrative, not a real-time performance benchmark.
        </p>
      </div>
    </section>
  );
}