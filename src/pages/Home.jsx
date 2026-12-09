
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const categories = [
  {
    number: "01",
    title: "Sorting",
    description: "Watch elements find their perfect order.",
    tag: "6 algorithms",
    color: "sorting-card",
    symbol: "↕",
    path: "/sorting",
  },
  {
    number: "02",
    title: "Searching",
    description: "Discover how algorithms find what matters.",
    tag: "2 algorithms",
    color: "searching-card",
    symbol: "⌕",
    path: "/searching",
  },
  {
    number: "03",
    title: "Race Mode",
    description: "Put algorithms head-to-head.",
    tag: "Compare",
    color: "race-card",
    symbol: "↗",
    path: "/race",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-eyebrow">
            <span /> THE ART OF UNDERSTANDING ALGORITHMS
          </div>

          <h1>
            Don't just learn.
            <br />
            <span>See it happen.</span>
          </h1>

          <p>
            A more visual way to understand data structures
            and algorithms. Explore, experiment and make
            every concept click.
          </p>

          <div className="hero-actions">
            <Link to="/explore" className="hero-primary">
              Explore algorithms <span>↗</span>
            </Link>
            <Link to="/learn" className="hero-secondary">
              How it works
            </Link>
          </div>

          <div className="hero-caption">
            <span>01 — VISUALIZE</span>
            <span>02 — EXPERIMENT</span>
            <span>03 — UNDERSTAND</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="art-label">A LITTLE ALGORITHM MAGIC</div>

          <div className="art-bars">
            {[38, 72, 48, 95, 60, 83, 32, 68].map((height, i) => (
              <motion.div
                key={i}
                className={`art-bar art-bar-${i + 1}`}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
              >
                <span>{[4, 8, 5, 10, 6, 9, 3, 7][i]}</span>
              </motion.div>
            ))}
          </div>

          <div className="art-bottom">
            <span>ARRAY / 08 ELEMENTS</span>
            <span>● LIVE VISUALIZATION</span>
          </div>

          <div className="floating-note">compare → swap → repeat</div>
        </motion.div>

        <div className="hero-decoration">A.</div>
      </section>

      <section className="category-section">
        <div className="category-heading">
          <div>
            <span className="section-kicker">THE PLAYGROUND</span>
            <h2>Pick your playground.</h2>
          </div>
          <p>
            From your first comparison to complex algorithms,
            start exploring at your own pace.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <Link
              to={item.path}
              className={`category-card ${item.color}`}
              key={item.number}
            >
              <div className="category-top">
                <span>{item.number} / MODULE</span>
                <span className="category-symbol">{item.symbol}</span>
              </div>

              <div>
                <span className="category-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="category-arrow">Explore module ↗</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
