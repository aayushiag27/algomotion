
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./SortingVisualizer.css";

const INITIAL_ARRAY = [42, 18, 65, 9, 31, 76, 24, 53, 12, 88, 37, 59];

const algorithms = [
  "Bubble Sort",
  "Selection Sort",
  "Insertion Sort",
  "Merge Sort",
  "Quick Sort",
  "Heap Sort",
];

function generateSteps(input, type) {
  const arr = [...input];
  const steps = [{ array: [...arr], active: [], sorted: [], comparisons: 0, swaps: 0 }];
  let comparisons = 0;
  let swaps = 0;

  const save = (active = [], sorted = []) => {
    steps.push({
      array: [...arr],
      active: [...active],
      sorted: [...sorted],
      comparisons,
      swaps,
    });
  };

  if (type === "Bubble Sort") {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        comparisons++;
        save([j, j + 1]);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swaps++;
          save([j, j + 1]);
        }
      }
      save([], Array.from({ length: i + 1 }, (_, k) => arr.length - 1 - k));
    }
  } else if (type === "Selection Sort") {
    for (let i = 0; i < arr.length; i++) {
      let min = i;
      for (let j = i + 1; j < arr.length; j++) {
        comparisons++;
        save([min, j], Array.from({ length: i }, (_, k) => k));
        if (arr[j] < arr[min]) min = j;
      }
      if (min !== i) {
        [arr[i], arr[min]] = [arr[min], arr[i]];
        swaps++;
      }
      save([i], Array.from({ length: i + 1 }, (_, k) => k));
    }
  } else if (type === "Insertion Sort") {
    for (let i = 1; i < arr.length; i++) {
      let j = i;
      while (j > 0) {
        comparisons++;
        save([j - 1, j]);
        if (arr[j - 1] <= arr[j]) break;
        [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
        swaps++;
        save([j - 1, j]);
        j--;
      }
    }
    save([], arr.map((_, i) => i));
    } else if (type === "Merge Sort") {
    const mergeSort = (left, right) => {
      if (left >= right) return;

      const mid = Math.floor((left + right) / 2);

      mergeSort(left, mid);
      mergeSort(mid + 1, right);

      const temp = [];
      let i = left;
      let j = mid + 1;

      while (i <= mid && j <= right) {
        comparisons++;
        save([i, j]);

        if (arr[i] <= arr[j]) {
          temp.push(arr[i++]);
        } else {
          temp.push(arr[j++]);
        }
      }

      while (i <= mid) temp.push(arr[i++]);
      while (j <= right) temp.push(arr[j++]);

      for (let k = 0; k < temp.length; k++) {
        arr[left + k] = temp[k];
        save([left + k]);
      }
    };

    mergeSort(0, arr.length - 1);
    save([], arr.map((_, i) => i));
    } else if (type === "Quick Sort") {
    const sorted = new Set();

    const quickSort = (low, high) => {
      if (low > high) return;

      if (low === high) {
        sorted.add(low);
        return;
      }

      const pivot = arr[high];
      let i = low - 1;

      for (let j = low; j < high; j++) {
        comparisons++;
        save([j, high], [...sorted]);

        if (arr[j] <= pivot) {
          i++;

          if (i !== j) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
            save([i, j], [...sorted]);
          }
        }
      }

      if (i + 1 !== high) {
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        swaps++;
      }

      const pivotIndex = i + 1;
      sorted.add(pivotIndex);
      save([pivotIndex], [...sorted]);

      quickSort(low, pivotIndex - 1);
      quickSort(pivotIndex + 1, high);
    };

    quickSort(0, arr.length - 1);
    save([], arr.map((_, i) => i));

  } else if (type === "Heap Sort") {
    const sorted = new Set();

    const heapify = (n, i) => {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n) {
        comparisons++;
        save([largest, left], [...sorted]);

        if (arr[left] > arr[largest]) {
          largest = left;
        }
      }

      if (right < n) {
        comparisons++;
        save([largest, right], [...sorted]);

        if (arr[right] > arr[largest]) {
          largest = right;
        }
      }

      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        swaps++;

        save([i, largest], [...sorted]);
        heapify(n, largest);
      }
    };

    const n = arr.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      heapify(n, i);
    }

    for (let i = n - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      swaps++;

      sorted.add(i);
      save([0, i], [...sorted]);

      heapify(i, 0);
    }

    sorted.add(0);
    save([], arr.map((_, i) => i));
  }
    if (steps.length === 1 || steps[steps.length - 1].sorted.length !== arr.length) {
    save([], arr.map((_, i) => i));
  }

  return steps;
}

export default function SortingVisualizer() {
  const [array, setArray] = useState(INITIAL_ARRAY);
  const [algorithm, setAlgorithm] = useState("Bubble Sort");
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [speed, setSpeed] = useState(500);
  const [playing, setPlaying] = useState(false);
  const [size, setSize] = useState(12);
  const intervalRef = useRef(null);

  const current = steps[stepIndex];

  const randomize = () => {
    setPlaying(false);
    setSteps([]);
    setStepIndex(0);
    setArray(Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10));
  };

  const startSort = () => {
    const generated = generateSteps(array, algorithm);
    setSteps(generated);
    setStepIndex(0);
    setPlaying(true);
  };

  useEffect(() => {
    if (!playing) return;
    intervalRef.current = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(intervalRef.current);
  }, [playing, speed, steps.length]);

  const reset = () => {
    setPlaying(false);
    setSteps([]);
    setStepIndex(0);
  };

  const displayArray = current?.array || array;
  const maxValue = Math.max(...displayArray);
  const finished = steps.length > 0 && stepIndex === steps.length - 1;

  return (
    <main className="sorting-page">
      <section className="sorting-heading">
        <span className="sorting-eyebrow">THE ALGORITHM PLAYGROUND</span>
        <h1>Sorting, <span>visualised.</span></h1>
        <p>Watch algorithms organise chaos, one step at a time.</p>
      </section>

      <section className="sorting-workspace">
        <div className="sorting-toolbar">
          <div>
            <label>ALGORITHM</label>
            <select
              value={algorithm}
              onChange={(e) => {
                setAlgorithm(e.target.value);
                reset();
              }}
            >
              {algorithms.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label>ARRAY SIZE · {size}</label>
            <input
              type="range"
              min="6"
              max="24"
              value={size}
              onChange={(e) => {
                setSize(Number(e.target.value));
                setPlaying(false);
                setSteps([]);
                setStepIndex(0);
              }}
            />
          </div>

          <button className="sorting-secondary" onClick={randomize}>
            ↻ Generate
          </button>
        </div>

        <div className="sorting-chart">
          {displayArray.map((value, index) => {
            const isActive = current?.active.includes(index);
            const isSorted = current?.sorted.includes(index);

            return (
              <div className="sorting-bar-wrap" key={index}>
                <motion.div
                  className={`sorting-bar ${isActive ? "active" : ""} ${isSorted ? "sorted" : ""}`}
                  animate={{ height: `${(value / maxValue) * 100}%` }}
                  transition={{ duration: 0.2 }}
                />
                {size <= 16 && <span>{value}</span>}
              </div>
            );
          })}
        </div>

        <div className="sorting-legend">
          <span><i className="legend-default" /> Unsorted</span>
          <span><i className="legend-active" /> Comparing</span>
          <span><i className="legend-sorted" /> Sorted</span>
        </div>

        <div className="sorting-controls">
          <button onClick={reset}>↺ Reset</button>
          <button onClick={() => setStepIndex((i) => Math.max(0, i - 1))} disabled={!steps.length || stepIndex === 0}>
            ← Previous
          </button>
          <button className="sorting-play" onClick={() => {
            if (!steps.length) startSort();
            else if (finished) {
              setStepIndex(0);
              setPlaying(true);
            } else setPlaying(!playing);
          }}>
            {playing ? "Ⅱ Pause" : finished ? "↻ Replay" : "▶ Play"}
          </button>
          <button onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))} disabled={!steps.length || finished}>
            Next →
          </button>
        </div>

        <div className="sorting-speed">
          <label>ANIMATION SPEED</label>
          <input
            type="range"
            min="100"
            max="1000"
            step="100"
            value={1100 - speed}
            onChange={(e) => setSpeed(1100 - Number(e.target.value))}
          />
          <span>{speed <= 300 ? "Fast" : speed <= 700 ? "Normal" : "Slow"}</span>
        </div>
      </section>

      <section className="sorting-stats">
        <div><span>COMPARISONS</span><strong>{current?.comparisons || 0}</strong></div>
        <div><span>SWAPS</span><strong>{current?.swaps || 0}</strong></div>
        <div><span>STEPS</span><strong>{steps.length ? `${stepIndex + 1} / ${steps.length}` : "0 / 0"}</strong></div>
        <div><span>STATUS</span><strong>{finished ? "Complete ✓" : playing ? "Running" : "Ready"}</strong></div>
      </section>
    </main>
  );
}
