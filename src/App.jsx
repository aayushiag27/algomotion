import AlgorithmRace from "./components/AlgorithmRace";
import { useEffect, useMemo, useState } from "react";
import "./App.css";
import SearchingVisualizer from "./components/SearchingVisualizer";

const INITIAL_ARRAY = [42, 18, 65, 29, 83, 11, 54, 36, 72, 24];

const algorithms = {
  bubble: {
    name: "Bubble Sort",
    category: "SORTING",
    description:
      "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
    complexity: "O(n²)",
    space: "O(1)",
    stable: "Yes",
  },
  selection: {
    name: "Selection Sort",
    category: "SORTING",
    description:
      "Selection Sort finds the smallest element in the unsorted section and places it in its correct position.",
    complexity: "O(n²)",
    space: "O(1)",
    stable: "No",
  },
  insertion: {
    name: "Insertion Sort",
    category: "SORTING",
    description:
      "Insertion Sort builds a sorted section by inserting each new element into its correct position.",
    complexity: "O(n²)",
    space: "O(1)",
    stable: "Yes",
  },
};

function createSteps(array, type) {
  const arr = [...array];
  const steps = [];
  const sorted = [];

  const saveStep = (compare = [], swapping = [], sortedNow = []) => {
    steps.push({
      array: [...arr],
      compare,
      swapping,
      sorted: [...sortedNow],
    });
  };

  saveStep();

  if (type === "bubble") {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        saveStep([j, j + 1], [], sorted);

        if (arr[j] > arr[j + 1]) {
          saveStep([], [j, j + 1], sorted);

          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

          saveStep([], [], sorted);
        }
      }

      sorted.unshift(arr.length - i - 1);
      saveStep([], [], sorted);
    }
  }

  if (type === "selection") {
    for (let i = 0; i < arr.length; i++) {
      let min = i;

      for (let j = i + 1; j < arr.length; j++) {
        saveStep([min, j], [], sorted);

        if (arr[j] < arr[min]) {
          min = j;
          saveStep([min], [], sorted);
        }
      }

      if (min !== i) {
        saveStep([], [i, min], sorted);
        [arr[i], arr[min]] = [arr[min], arr[i]];
      }

      sorted.push(i);
      saveStep([], [], sorted);
    }
  }

  if (type === "insertion") {
    for (let i = 1; i < arr.length; i++) {
      let j = i;

      while (j > 0) {
        saveStep([j - 1, j], [], sorted);

        if (arr[j - 1] > arr[j]) {
          saveStep([], [j - 1, j], sorted);
          [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
          saveStep([], [], sorted);
          j--;
        } else {
          break;
        }
      }

      sorted.push(i);
      saveStep([], [], sorted);
    }
  }

  saveStep([], [], arr.map((_, index) => index));

  return steps;
}

function App() {
  const [array, setArray] = useState(INITIAL_ARRAY);
  const [algorithm, setAlgorithm] = useState("bubble");
  const [stepIndex, setStepIndex] = useState(0);
  const [speed, setSpeed] = useState(450);
  const [isPlaying, setIsPlaying] = useState(false);
  const [arraySize, setArraySize] = useState(10);

  const steps = useMemo(
    () => createSteps(array, algorithm),
    [array, algorithm]
  );

  const currentStep = steps[stepIndex] || steps[0];

  const comparisons = steps
    .slice(0, stepIndex + 1)
    .filter((step) => step.compare.length > 0).length;

  const swaps = steps
    .slice(0, stepIndex + 1)
    .filter((step) => step.swapping.length > 0).length;

  const progress = steps.length
    ? Math.round((stepIndex / (steps.length - 1)) * 100)
    : 0;

  useEffect(() => {
    if (!isPlaying) return;

    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      setStepIndex((previous) => previous + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, speed, steps.length]);

  function resetVisualization() {
    setIsPlaying(false);
    setStepIndex(0);
  }

  function generateArray(size = arraySize) {
    setIsPlaying(false);

    const newArray = Array.from(
      { length: size },
      () => Math.floor(Math.random() * 90) + 10
    );

    setArray(newArray);
    setStepIndex(0);
  }

  function changeAlgorithm(value) {
    setIsPlaying(false);
    setAlgorithm(value);
    setStepIndex(0);
  }

  function togglePlay() {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
      return;
    }

    setIsPlaying((previous) => !previous);
  }

  function nextStep() {
    setIsPlaying(false);
    setStepIndex((previous) =>
      Math.min(previous + 1, steps.length - 1)
    );
  }

  function previousStep() {
    setIsPlaying(false);
    setStepIndex((previous) => Math.max(previous - 1, 0));
  }

  const selectedAlgorithm = algorithms[algorithm];

  return (
    <div className="app">
      <header className="topbar">
        <a href="#" className="brand">
          <span className="brand-mark">A.</span>
          <span>algomotion</span>
        </a>

       <nav className="nav-links">
  <a href="#visualizer">Visualizer</a>
  <a href="#race">Race Mode</a>
  <a href="#search">Search Lab</a>
  <a href="#learn">Learn</a>
</nav>

        <a href="#visualizer" className="nav-action">
          Start exploring <span>↗</span>
        </a>
      </header>

      <main>
        <section className="intro">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            THE ART OF UNDERSTANDING ALGORITHMS
          </div>

          <h1>
            Don't just learn.
            <br />
            <span>See it happen.</span>
          </h1>

          <p>
            Explore the logic behind algorithms through interactive
            visualizations. One step, one comparison, one idea at a time.
          </p>

          <a href="#visualizer" className="primary-link">
            Explore the visualizer <span>↓</span>
          </a>
        </section>

        <section className="visualizer-section" id="visualizer">
          <div className="section-heading">
            <div>
              <span className="section-number">01 / INTERACTIVE LAB</span>
              <h2>Algorithm visualizer</h2>
            </div>
            <span className="live-label">
              <span /> LIVE SIMULATION
            </span>
          </div>

          <div className="workspace">
            <aside className="algorithm-sidebar" id="algorithms">
              <div className="sidebar-label">EXPLORE</div>
              <h3>Algorithms</h3>

              <div className="algorithm-group">
                <span className="group-label">ARRAY · SORTING</span>

                {Object.entries(algorithms).map(([key, item], index) => (
                  <button
                    key={key}
                    className={`algorithm-option ${
                      algorithm === key ? "active" : ""
                    }`}
                    onClick={() => changeAlgorithm(key)}
                  >
                    <span className="option-index">0{index + 1}</span>
                    <span>{item.name}</span>
                    {algorithm === key && <span className="option-arrow">↗</span>}
                  </button>
                ))}
              </div>

              <div className="sidebar-note">
                <span className="note-symbol">✳</span>
                <p>More algorithms coming soon.</p>
              </div>
            </aside>

            <div className="visualizer-main">
              <div className="visualizer-title">
                <div>
                  <span className="section-number">CURRENT MODULE</span>
                  <h3>{selectedAlgorithm.name}</h3>
                </div>
                <span className="module-tag">SORTING</span>
              </div>

              <div className="chart-area">
                <div className="chart-topline">
                  <span>ARRAY ELEMENTS</span>
                  <span>{currentStep.array.length} ITEMS</span>
                </div>

                <div className="bars">
                  {currentStep.array.map((value, index) => {
                    const isSwapping =
                      currentStep.swapping.includes(index);
                    const isComparing =
                      currentStep.compare.includes(index);
                    const isSorted =
                      currentStep.sorted.includes(index);

                    let className = "bar";

                    if (isSorted) className += " sorted";
                    else if (isSwapping) className += " swapping";
                    else if (isComparing) className += " comparing";

                    return (
                      <div className="bar-column" key={index}>
                        <div
                          className={className}
                          style={{ height: `${value}%` }}
                        >
                          <span>{value}</span>
                        </div>
                        <span className="bar-index">{index}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="legend">
                  <span><i className="legend-normal" /> Unsorted</span>
                  <span><i className="legend-compare" /> Comparing</span>
                  <span><i className="legend-swap" /> Swapping</span>
                  <span><i className="legend-sorted" /> Sorted</span>
                </div>
              </div>

              <div className="controls">
                <div className="play-controls">
                  <button
                    className="icon-button"
                    onClick={previousStep}
                    disabled={stepIndex === 0}
                    aria-label="Previous step"
                  >
                    ←
                  </button>

                  <button className="play-button" onClick={togglePlay}>
                    {isPlaying ? "Ⅱ  Pause" : "▶  Start"}
                  </button>

                  <button
                    className="icon-button"
                    onClick={nextStep}
                    disabled={stepIndex === steps.length - 1}
                    aria-label="Next step"
                  >
                    →
                  </button>

                  <button
                    className="reset-button"
                    onClick={resetVisualization}
                  >
                    ↺ Reset
                  </button>
                </div>

                <div className="control-settings">
                  <label>
                    <span>ARRAY SIZE</span>
                    <select
                      value={arraySize}
                      onChange={(event) => {
                        const size = Number(event.target.value);
                        setArraySize(size);
                        generateArray(size);
                      }}
                    >
                      <option value="6">6</option>
                      <option value="8">8</option>
                      <option value="10">10</option>
                      <option value="12">12</option>
                      <option value="16">16</option>
                    </select>
                  </label>

                  <label className="speed-control">
                    <span>SPEED</span>
                    <input
                      type="range"
                      min="80"
                      max="900"
                      step="20"
                      value={980 - speed}
                      onChange={(event) =>
                        setSpeed(980 - Number(event.target.value))
                      }
                    />
                  </label>

                  <button
                    className="generate-button"
                    onClick={() => generateArray()}
                  >
                    ↻ New array
                  </button>
                </div>
              </div>

              <div className="progress-area">
                <div className="progress-label">
                  <span>PROGRESS</span>
                  <span>{progress}%</span>
                </div>
                <div className="progress-track">
                  <div style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="metrics">
                <div>
                  <span>COMPARISONS</span>
                  <strong>{comparisons}</strong>
                </div>
                <div>
                  <span>SWAPS</span>
                  <strong>{swaps}</strong>
                </div>
                <div>
                  <span>CURRENT STEP</span>
                  <strong>{stepIndex + 1}/{steps.length}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>
<AlgorithmRace />

<SearchingVisualizer />

<section className="learn-section" id="learn">
          <div className="learn-heading">
            <span className="section-number">02 / UNDER THE HOOD</span>
            <h2>Understand the logic.</h2>
            <p>
              Every algorithm has a story. Here's what happens behind
              the visualization.
            </p>
          </div>

          <div className="learn-content">
            <div className="learn-description">
              <span className="section-number">THE CONCEPT</span>
              <h3>{selectedAlgorithm.name}</h3>
              <p>{selectedAlgorithm.description}</p>
            </div>

            <div className="complexity-grid">
              <div>
                <span>TIME COMPLEXITY</span>
                <strong>{selectedAlgorithm.complexity}</strong>
              </div>
              <div>
                <span>SPACE COMPLEXITY</span>
                <strong>{selectedAlgorithm.space}</strong>
              </div>
              <div>
                <span>STABLE</span>
                <strong>{selectedAlgorithm.stable}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="closing-section">
          <span className="section-number">KEEP EXPLORING</span>
          <h2>
            Make the complex
            <br />
            <span>feel simple.</span>
          </h2>
          <a href="#visualizer" className="primary-link">
            Back to visualizer ↑
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="brand">
          <span className="brand-mark">A.</span>
          <span>algomotion</span>
        </a>
        <span>Built to make algorithms click.</span>
        <span>© 2026 ALGOMOTION</span>
      </footer>
    </div>
  );
}

export default App;
