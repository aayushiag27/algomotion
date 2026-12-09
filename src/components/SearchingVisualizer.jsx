
import { useMemo, useState } from "react";
import "./SearchingVisualizer.css";

const INITIAL_VALUES = [12, 25, 8, 43, 17, 31, 6, 39];

function createSearchSteps(values, target, algorithm) {
  const steps = [];
  let comparisons = 0;

  const addStep = (active, status, message, found = false) => {
    steps.push({
      active,
      status,
      message,
      comparisons,
      found,
    });
  };

  if (algorithm === "linear") {
    let found = false;

    for (let i = 0; i < values.length; i++) {
      comparisons++;
      const isMatch = values[i] === target;

      addStep(
        i,
        isMatch ? "found" : "checking",
        isMatch
          ? `${target} found at index ${i}!`
          : `Checking ${values[i]} against ${target}`,
        isMatch
      );

      if (isMatch) {
        found = true;
        break;
      }
    }

    if (!found) {
      addStep(-1, "not-found", `${target} was not found in the array.`);
    }
  } else {
    const sorted = [...values].sort((a, b) => a - b);
    let left = 0;
    let right = sorted.length - 1;
    let found = false;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      comparisons++;

      if (sorted[mid] === target) {
        addStep(
          mid,
          "found",
          `${target} found at index ${mid} in the sorted array!`,
          true
        );
        found = true;
        break;
      }

      addStep(
        mid,
        "checking",
        `Checking middle element ${sorted[mid]}.`,
      );

      if (sorted[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    if (!found) {
      addStep(-1, "not-found", `${target} was not found in the array.`);
    }
  }

  return steps;
}

export default function SearchingVisualizer() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [targetInput, setTargetInput] = useState("31");
  const [algorithm, setAlgorithm] = useState("linear");
  const [stepIndex, setStepIndex] = useState(-1);

  const target = Number(targetInput);

  const steps = useMemo(() => {
    if (!Number.isFinite(target)) return [];
    return createSearchSteps(values, target, algorithm);
  }, [values, target, algorithm]);

  const currentStep = steps[stepIndex];
  const isFinished =
    stepIndex >= 0 &&
    stepIndex === steps.length - 1;

  function startSearch() {
    if (!targetInput.trim() || !Number.isFinite(target)) return;
    setStepIndex(0);
  }

  function resetSearch() {
    setStepIndex(-1);
  }

  function generateArray() {
    const randomValues = Array.from(
      { length: 8 },
      () => Math.floor(Math.random() * 90) + 1
    );
    setValues(randomValues);
    setStepIndex(-1);
  }

  function updateArray(value) {
    const parsed = value
      .split(",")
      .map((item) => Number(item.trim()));

    if (
      parsed.length > 0 &&
      parsed.every((number) => Number.isFinite(number))
    ) {
      setValues(parsed);
      setStepIndex(-1);
    }
  }

  const displayedValues =
    algorithm === "binary"
      ? [...values].sort((a, b) => a - b)
      : values;

  return (
    <section className="search-lab" id="search">
      <div className="search-heading">
        <span className="search-eyebrow">02 / SEARCH ALGORITHMS</span>
        <h2>Find the <span>signal.</span></h2>
        <p>
          Watch searching algorithms explore an array,
          one comparison at a time.
        </p>
      </div>

      <div className="search-card">
        <div className="search-toolbar">
          <div>
            <span className="search-label">ALGORITHM</span>
            <div className="search-tabs">
              <button
                className={algorithm === "linear" ? "active" : ""}
                onClick={() => {
                  setAlgorithm("linear");
                  resetSearch();
                }}
              >
                Linear Search
              </button>
              <button
                className={algorithm === "binary" ? "active" : ""}
                onClick={() => {
                  setAlgorithm("binary");
                  resetSearch();
                }}
              >
                Binary Search
              </button>
            </div>
          </div>

          <button className="search-random" onClick={generateArray}>
            ↻ New array
          </button>
        </div>

        <div className="search-array">
          {displayedValues.map((value, index) => {
            const active = currentStep?.active === index;
            const found = active && currentStep?.found;

            return (
              <div className="search-cell" key={`${value}-${index}`}>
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
              </div>
            );
          })}
        </div>

        <div className="search-inputs">
          <label>
            <span className="search-label">TARGET VALUE</span>
            <input
              type="number"
              value={targetInput}
              onChange={(event) => {
                setTargetInput(event.target.value);
                resetSearch();
              }}
              placeholder="Enter a number"
            />
          </label>

          <label className="array-input">
            <span className="search-label">CUSTOM ARRAY</span>
            <input
              type="text"
              defaultValue={values.join(", ")}
              key={values.join(",")}
              onBlur={(event) => updateArray(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  updateArray(event.target.value);
                  event.target.blur();
                }
              }}
              placeholder="12, 25, 8, 43..."
            />
          </label>
        </div>

        <div className="search-actions">
          <button className="search-start" onClick={startSearch}>
            ▶ Start Search
          </button>
          <button
            onClick={() => setStepIndex((previous) =>
              Math.max(0, previous - 1)
            )}
            disabled={stepIndex <= 0}
          >
            ← Previous
          </button>
          <button
            onClick={() => setStepIndex((previous) =>
              Math.min(steps.length - 1, previous + 1)
            )}
            disabled={stepIndex < 0 || isFinished}
          >
            Next →
          </button>
          <button onClick={resetSearch}>Reset</button>
        </div>

        <div className="search-feedback">
          <div>
            <span className="search-label">COMPARISONS</span>
            <strong>{currentStep?.comparisons ?? 0}</strong>
          </div>

          <div className="search-message">
            {currentStep?.message ?? "Ready when you are. Start a search."}
          </div>

          <div className="search-status">
            {currentStep?.found
              ? "FOUND ✓"
              : currentStep?.status === "not-found"
              ? "NOT FOUND"
              : isFinished
              ? "COMPLETE"
              : "READY"}
          </div>
        </div>
      </div>
    </section>
  );
}
