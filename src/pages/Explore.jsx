
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Explore.css";

const algorithms = [
  {
    name: "Bubble Sort",
    category: "Sorting",
    difficulty: "Beginner",
    description: "Watch adjacent elements swap until the array is sorted.",
    complexity: "O(n²)",
    route: "/sorting",
    number: "01",
  },
  {
    name: "Selection Sort",
    category: "Sorting",
    difficulty: "Beginner",
    description: "Find the smallest element and place it in the right position.",
    complexity: "O(n²)",
    route: "/sorting",
    number: "02",
  },
  {
    name: "Insertion Sort",
    category: "Sorting",
    difficulty: "Beginner",
    description: "Build a sorted array one element at a time.",
    complexity: "O(n²)",
    route: "/sorting",
    number: "03",
  },
  {
    name: "Merge Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    description: "Divide the array, sort each half and merge the results.",
    complexity: "O(n log n)",
    route: "/sorting",
    number: "04",
  },
  {
    name: "Quick Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    description: "Partition elements around a pivot to sort efficiently.",
    complexity: "O(n log n)",
    route: "/sorting",
    number: "05",
  },
  {
    name: "Heap Sort",
    category: "Sorting",
    difficulty: "Advanced",
    description: "Use a binary heap to organise elements in order.",
    complexity: "O(n log n)",
    route: "/sorting",
    number: "06",
  },
  {
    name: "Linear Search",
    category: "Searching",
    difficulty: "Beginner",
    description: "Find a target by checking elements one by one.",
    complexity: "O(n)",
    route: "/searching",
    number: "07",
  },
  {
    name: "Binary Search",
    category: "Searching",
    difficulty: "Intermediate",
    description: "Repeatedly divide a sorted search space in half.",
    complexity: "O(log n)",
    route: "/searching",
    number: "08",
  },
];

const categories = ["All", "Sorting", "Searching", "Data Structures"];

export default function Explore() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredAlgorithms = algorithms.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="explore-page">
      <section className="explore-hero">
        <span className="explore-eyebrow">THE ALGORITHM LIBRARY</span>

        <h1>
          Explore the art of
          <span> problem solving.</span>
        </h1>

        <p>
          Discover algorithms, understand their logic, and bring
          every concept to life through interactive visualisations.
        </p>

        <div className="explore-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search algorithms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="explore-library">
        <div className="explore-library-heading">
          <div>
            <span className="explore-eyebrow">YOUR LEARNING SPACE</span>
            <h2>Browse algorithms</h2>
          </div>

          <span className="explore-count">
            {filteredAlgorithms.length} algorithms
          </span>
        </div>

        <div className="explore-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="explore-grid">
          {filteredAlgorithms.map((item) => (
            <article className="explore-card" key={item.number}>
              <div className="explore-card-top">
                <span className="explore-number">{item.number}</span>
                <span className={`difficulty ${item.difficulty.toLowerCase()}`}>
                  {item.difficulty}
                </span>
              </div>

              <span className="explore-category">{item.category}</span>

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <div className="explore-card-bottom">
                <span>
                  <small>TIME COMPLEXITY</small>
                  <strong>{item.complexity}</strong>
                </span>

                <button onClick={() => navigate(item.route)}>
                  Explore <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredAlgorithms.length === 0 && (
          <div className="explore-empty">
            <h3>No algorithms found</h3>
            <p>Try another search or choose a different category.</p>
          </div>
        )}
      </section>
    </main>
  );
}
