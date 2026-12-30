
import { useEffect, useMemo, useState } from "react";
import "./SearchingVisualizer.css";

const INITIAL_VALUES = [12, 25, 8, 43, 17, 31, 6, 39];

function createSearchSteps(values, target, algorithm) {
  const steps = [];
  let comparisons = 0;

  const sorted = algorithm === "binary"
    ? [...values].sort((a, b) => a - b)
    : values;

  const addStep = (data) => {
    steps.push({
      comparisons,
      ...data,
    });
  };

  if (algorithm === "linear") {
    let found = false;

    for (let i = 0; i < sorted.length; i++) {
      comparisons++;
      const match = sorted[i] === target;

      addStep({
        active: i,
        status: match ? "found" : "checking",
        message: match
          ? `${target} found at index ${i}!`
          : `Checking ${sorted[i]} against ${target}. Not a match.`,
        found: match,
      });

      if (match) {
        found = true;
        break;
      }
    }

    if (!found) {
      addStep({
        active: -1,
        status: "not-found",
        message: `${target} was not found. Every element has been checked.`,
        found: false,
      });
    }
  } else {
    let left = 0;
    let right = sorted.length - 1;
    let found = false;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      comparisons++;

      if (sorted[mid] === target) {
        addStep({
          active: mid,
          left,
          right,
          mid,
          status: "found",
          message: `Found ${target} at index ${mid}! The middle element matches.`,
          found: true,
        });

        found = true;
        break;
      }

      addStep({
        active: mid,
        left,
        right,
        mid,
        status: "checking",
        message: `${sorted[mid]} is ${sorted[mid] < target ? "smaller" : "larger"} than ${target}. ${sorted[mid] < target ? "Search the right half." : "Search the left half."}`,
        found: false,
      });

      if (sorted[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    if (!found) {
      addStep({
        active: -1,
        left,
        right,
        mid: -1,
        status: "not-found",
        message: `${target} was not found. The search range is now empty.`,
        found: false,
      });
    }
  }

  return { steps, sorted };
}

export default function SearchingVisualizer() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [targetInput, setTargetInput] = useState("31");
  const [algorithm, setAlgorithm] = useState("linear");
  const [stepIndex, setStepIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const [arrayInput, setArrayInput] = useState(INITIAL_VALUES.join(", "));
  const [error, setError] = useState("");

  const target = Number(targetInput);

  const { steps, sorted } = useMemo(() => {
    if (!targetInput.trim() || !Number.isFinite(target)) {
      return { steps: [], sorted: values };
    }

    return createSearchSteps(values, target, algorithm);
  }, [values, target, targetInput, algorithm]);

  const currentStep = steps[stepIndex];

  const isFinished =
    stepIndex >= 0 && stepIndex === steps.length - 1;

  useEffect(() => {
    if (!playing) return undefined;

    if (isFinished) {
      setPlaying(false);
      return undefined;
    }

    const timer = setTimeout(() => {
      setStepIndex((previous) => Math.min(previous + 1, steps.length - 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [playing, stepIndex, speed, steps.length, isFinished]);

  function resetSearch() {
    setPlaying(false);
    setStepIndex(-1);
  }

  function startSearch() {
    if (!targetInput.trim() || !Number.isFinite(target)) {
      setError("Please enter a valid target number.");
      return;
    }

    setError("");
    setPlaying(false);
    setStepIndex(0);
  }

  function togglePlay() {
    if (!steps.length) return;

    if (isFinished || stepIndex === -1) {
      setStepIndex(0);
    }

    setPlaying((previous) => !previous);
  }

  function generateArray() {
    const randomValues = Array.from(
      { length: 8 },
      () => Math.floor(Math.random() * 90) + 1
    );

    setValues(randomValues);
    setArrayInput(randomValues.join(", "));
    setError("");
    resetSearch();
  }

  function updateArray() {
    const parsed = arrayInput.split(",").map((item) => item.trim());

    if (
      parsed.length === 0 ||
      parsed.length > 20 ||
      parsed.some((item) => item === "" || !Number.isFinite(Number(item)))
    ) {
      setError("Enter between 1 and 20 valid numbers, separated by commas.");
      return;
    }

    setValues(parsed.map(Number));
    setError("");
    resetSearch();
  }

  function changeAlgorithm(nextAlgorithm) {
    setAlgorithm(nextAlgorithm);
    resetSearch();
  }

  const displayedValues = sorted;

  return (
    <section className="search-lab" id="search">
      <div className="search-heading">
        <span className="search-eyebrow">02 / SEARCH ALGORITHMS</span>
        <h2>Find the <span>signal.</span></h2>
        <p>
          Explore how algorithms find a target, one comparison at a time.
        </p>
      </div>

      <div className="search-card">
        <div className="search-toolbar">
          <div>
            <span className="search-label">CHOOSE YOUR ALGORITHM</span>

            <div className="search-tabs">
              <button
                className={algorithm === "linear" ? "active" : ""}
                onClick={() => changeAlgorithm("linear")}
              >
                Linear Search
              </button>

              <button
                className={algorithm === "binary" ? "active" : ""}
                onClick={() => changeAlgorithm("binary")}
              >
                Binary Search
              </button>
            </div>
          </div>

          <button className="search-random" onClick={generateArray}>
            ↻ New array
          </button>
        </div>

        {algorithm === "binary" && (
          <div className="search-info">
            <span>✦</span>
            Binary Search requires a sorted array. Your values are sorted
            automatically for this visualisation.
          </div>
        )}

        <div className="search-array">
          {displayedValues.map((value, index) => {
            const active = currentStep?.active === index;
            const found = active && currentStep?.found;
            const eliminated =
              algorithm === "binary" &&
              currentStep &&
              currentStep.status !== "not-found" &&
              (index < currentStep.left || index > currentStep.right);

            return (
              <div
                className={[
                  "search-cell",
                  active ? "cell-active" : "",
                  eliminated ? "cell-eliminated" : "",
                ].join(" ")}
                key={`${value}-${index}`}
              >
                <div
                  className={[
                    "search-number",
                    active ? "checking" : "",
                    found ? "is-found" : "",
                  ].join(" ")}
                >
                  {value}
                </div>

                <span>{index}</span>

                {algorithm === "binary" && currentStep && (
                  <span className="search-pointer">
                    {currentStep.left === index && "L"}
                    {currentStep.mid === index && "M"}
                    {currentStep.right === index && "R"}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="search-legend">
          <span><i className="legend-checking" /> Checking</span>
          <span><i className="legend-found" /> Found</span>
          {algorithm === "binary" && (
            <span><i className="legend-eliminated" /> Eliminated</span>
          )}
        </div>

        <div className="search-inputs">
          <label>
            <span className="search-label">TARGET VALUE</span>
            <input
              type="number"
              value={targetInput}
              onChange={(event) => {
                setTargetInput(event.target.value);
                setError("");
                resetSearch();
              }}
              placeholder="Enter a number"
            />
          </label>

          <label className="array-input">
            <span className="search-label">CUSTOM ARRAY (MAX 20)</span>
            <input
              type="text"
              value={arrayInput}
              onChange={(event) => setArrayInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") updateArray();
              }}
              placeholder="12, 25, 8, 43..."
            />
          </label>

          <button className="search-apply" onClick={updateArray}>
            Apply array
          </button>
        </div>

        {error && <p className="search-error">{error}</p>}

        <div className="search-playback">
          <div className="search-actions">
            <button className="search-start" onClick={startSearch}>
              ↻ Restart
            </button>

            <button onClick={() => setStepIndex((previous) => Math.max(0, previous - 1))}
              disabled={stepIndex <= 0}>
              ← Previous
            </button>

            <button onClick={() => setStepIndex((previous) => Math.min(steps.length - 1, previous + 1))}
              disabled={stepIndex < 0 || isFinished}>
              Next →
            </button>

            <button
              className="search-play"
              onClick={togglePlay}
              disabled={!steps.length}
            >
              {playing ? "Ⅱ Pause" : "▶ Auto play"}
            </button>

            <button onClick={resetSearch}>Reset</button>
          </div>

          <label className="search-speed">
            <span className="search-label">SPEED</span>
            <input
              type="range"
              min="200"
              max="1800"
              step="100"
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
            />
            <span>{speed <= 500 ? "Fast" : speed >= 1400 ? "Slow" : "Normal"}</span>
          </label>
        </div>

        <div className="search-progress">
          <div
            className="search-progress-fill"
            style={{
              width: `${steps.length ? ((stepIndex + 1) / steps.length) * 100 : 0}%`,
            }}
          />
        </div>

        <div className="search-feedback">
          <div className="search-stat">
            <span className="search-label">COMPARISONS</span>
            <strong>{currentStep?.comparisons ?? 0}</strong>
          </div>

          <div className="search-message">
            <span className="search-label">ALGORITHM EXPLANATION</span>
            <p>{currentStep?.message ?? "Ready when you are. Start a search."}</p>
          </div>

          <div className="search-status">
            {currentStep?.found
              ? "FOUND ✓"
              : currentStep?.status === "not-found"
                ? "NOT FOUND"
                : isFinished
                  ? "COMPLETE"
                  : playing
                    ? "RUNNING"
                    : "READY"}
          </div>
        </div>
      </div>
    </section>
  );
}
