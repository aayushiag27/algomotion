
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Learn.css";

const topics = [
  {
    id: "arrays",
    number: "01",
    title: "Arrays",
    category: "Fundamentals",
    level: "Beginner",
    duration: "25 min",
    description: "Understand how data is stored and accessed using arrays.",
    color: "lavender",
    icon: "▤",
    lessons: [
      {
        title: "Introduction to Arrays",
        content:
          "An array is a linear data structure that stores elements of the same type in contiguous memory locations. Each element can be accessed using its index.",
        example: "const numbers = [10, 20, 30, 40];\nconsole.log(numbers[0]); // 10",
        takeaway: "Array indexing starts from 0. Accessing an element by index takes O(1) time."
      },
      {
        title: "Array Operations",
        content:
          "Common array operations include traversal, insertion, deletion, searching and updating elements.",
        example: "const numbers = [10, 20, 30];\nnumbers.push(40);\nnumbers.pop();",
        takeaway: "Insertion and deletion can take O(n) time when elements need to shift."
      },
      {
        title: "Time Complexity",
        content:
          "Time complexity describes how the execution time of an operation grows with input size.",
        example: "Access: O(1)\nSearch: O(n)\nInsert at end: O(1) average",
        takeaway: "Understanding complexity helps you choose efficient solutions."
      }
    ]
  },
  {
    id: "strings",
    number: "02",
    title: "Strings",
    category: "Fundamentals",
    level: "Beginner",
    duration: "20 min",
    description: "Explore characters, string operations and common patterns.",
    color: "peach",
    icon: "Aa",
    lessons: [
      {
        title: "Introduction to Strings",
        content:
          "A string is a sequence of characters. Strings are commonly used to represent and manipulate text.",
        example: 'const name = "AlgoMotion";\nconsole.log(name.length);',
        takeaway: "Strings are indexed sequences of characters."
      },
      {
        title: "String Operations",
        content:
          "You can access characters, combine strings, extract substrings and search for patterns.",
        example: 'const text = "Hello";\nconsole.log(text.toUpperCase());',
        takeaway: "Choose operations carefully because some create new strings."
      }
    ]
  },
  {
    id: "linked-lists",
    number: "03",
    title: "Linked Lists",
    category: "Linear Structures",
    level: "Intermediate",
    duration: "30 min",
    description: "Learn nodes, pointers and dynamic data organisation.",
    color: "yellow",
    icon: "⇢",
    lessons: [
      {
        title: "Introduction to Linked Lists",
        content:
          "A linked list is a linear data structure made of nodes. Each node stores data and a reference to the next node.",
        example: "10 → 20 → 30 → null",
        takeaway: "Unlike arrays, linked list nodes do not need contiguous memory."
      },
      {
        title: "Types of Linked Lists",
        content:
          "The main types are singly linked lists, doubly linked lists and circular linked lists.",
        example: "Singly: 10 → 20 → 30 → null\nDoubly: 10 ⇄ 20 ⇄ 30",
        takeaway: "The structure determines how nodes can be traversed."
      }
    ]
  },
  {
    id: "stacks",
    number: "04",
    title: "Stacks",
    category: "Linear Structures",
    level: "Beginner",
    duration: "20 min",
    description: "Understand the Last In, First Out principle.",
    color: "pink",
    icon: "▥",
    lessons: [
      {
        title: "Introduction to Stacks",
        content:
          "A stack is a linear data structure that follows LIFO: Last In, First Out.",
        example: "Push(10)\nPush(20)\nPop() → 20",
        takeaway: "The most recently inserted element is removed first."
      },
      {
        title: "Stack Operations",
        content:
          "Push adds an element, pop removes the top element and peek returns the top element without removing it.",
        example: "push() → Insert\npop() → Remove\npeek() → View top",
        takeaway: "Stack operations typically take O(1) time."
      }
    ]
  },
  {
    id: "queues",
    number: "05",
    title: "Queues",
    category: "Linear Structures",
    level: "Beginner",
    duration: "20 min",
    description: "Explore First In, First Out data processing.",
    color: "blue",
    icon: "⇥",
    lessons: [
      {
        title: "Introduction to Queues",
        content:
          "A queue is a linear data structure that follows FIFO: First In, First Out.",
        example: "Enqueue(10)\nEnqueue(20)\nDequeue() → 10",
        takeaway: "The earliest inserted element is removed first."
      },
      {
        title: "Types of Queues",
        content:
          "Common types include simple queues, circular queues, priority queues and deques.",
        example: "Front → 10 → 20 → 30 ← Rear",
        takeaway: "Different queue types solve different ordering problems."
      }
    ]
  },
  {
    id: "trees",
    number: "06",
    title: "Trees",
    category: "Non-linear Structures",
    level: "Intermediate",
    duration: "35 min",
    description: "Discover hierarchical data and tree traversal.",
    color: "lavender",
    icon: "⑂",
    lessons: [
      {
        title: "Introduction to Trees",
        content:
          "A tree is a non-linear data structure consisting of nodes connected by edges. It begins with a root node.",
        example: "        10\n       /  \\\n      5    15\n     / \\\n    2   7",
        takeaway: "Trees represent hierarchical relationships."
      },
      {
        title: "Tree Traversals",
        content:
          "Tree traversal means visiting every node. Common methods include inorder, preorder and postorder.",
        example: "Inorder: Left → Root → Right\nPreorder: Root → Left → Right\nPostorder: Left → Right → Root",
        takeaway: "Traversal order changes the sequence in which nodes are visited."
      }
    ]
  },
  {
    id: "graphs",
    number: "07",
    title: "Graphs",
    category: "Non-linear Structures",
    level: "Advanced",
    duration: "40 min",
    description: "Understand vertices, edges and graph traversal.",
    color: "peach",
    icon: "⌘",
    lessons: [
      {
        title: "Introduction to Graphs",
        content:
          "A graph is a non-linear data structure consisting of vertices and edges connecting them.",
        example: "A —— B\n|     |\nC —— D",
        takeaway: "Graphs model networks and relationships."
      },
      {
        title: "Graph Traversal",
        content:
          "Breadth First Search explores neighbours level by level, while Depth First Search explores a path before backtracking.",
        example: "BFS → Level by level\nDFS → Go deep, then backtrack",
        takeaway: "BFS and DFS are fundamental graph traversal techniques."
      }
    ]
  },
  {
    id: "hashing",
    number: "08",
    title: "Hashing",
    category: "Advanced Concepts",
    level: "Intermediate",
    duration: "25 min",
    description: "Learn hash functions, hash tables and collisions.",
    color: "yellow",
    icon: "#",
    lessons: [
      {
        title: "Introduction to Hashing",
        content:
          "Hashing transforms a key into an index using a hash function. This allows efficient data storage and retrieval.",
        example: "Key → Hash Function → Index",
        takeaway: "A good hash function distributes keys efficiently."
      },
      {
        title: "Collision Handling",
        content:
          "A collision occurs when different keys map to the same index. Chaining and open addressing are common solutions.",
        example: "Chaining → Store multiple entries in a bucket\nOpen Addressing → Find another available slot",
        takeaway: "Collision handling is essential for reliable hash tables."
      }
    ]
  }
];

const filters = ["All topics", "Beginner", "Intermediate", "Advanced"];

function Learn() {
  const [activeFilter, setActiveFilter] = useState("All topics");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [activeLesson, setActiveLesson] = useState(0);
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("algomotion-learn-progress")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "algomotion-learn-progress",
      JSON.stringify(completed)
    );
  }, [completed]);

  const totalLessons = topics.reduce(
    (sum, topic) => sum + topic.lessons.length,
    0
  );

  const progress = Math.round((completed.length / totalLessons) * 100);

  const filteredTopics =
    activeFilter === "All topics"
      ? topics
      : topics.filter((topic) => topic.level === activeFilter);

  const isLessonCompleted = (topicId, lessonIndex) =>
    completed.includes(`${topicId}-${lessonIndex}`);

  const toggleComplete = (topicId, lessonIndex) => {
    const lessonId = `${topicId}-${lessonIndex}`;

    setCompleted((previous) =>
      previous.includes(lessonId)
        ? previous.filter((item) => item !== lessonId)
        : [...previous, lessonId]
    );
  };

  const openTopic = (topic) => {
    setSelectedTopic(topic);
    setActiveLesson(0);
  };

  const closeLesson = () => {
    setSelectedTopic(null);
    setActiveLesson(0);
  };

  return (
    <div className="learn-page">
      <section className="learn-hero">
        <div className="learn-hero-copy">
          <span className="learn-eyebrow">YOUR DSA LEARNING SPACE</span>
          <h1>
            Understand more.
            <br />
            <span>Memorise less.</span>
          </h1>
          <p>
            Build strong problem-solving foundations, one concept at a time.
            Learn the logic behind every algorithm.
          </p>
          <a href="#learning-paths" className="learn-primary-btn">
            Explore learning paths <span>↗</span>
          </a>
        </div>

        <div className="learn-hero-art" aria-hidden="true">
          <div className="learn-orbit orbit-one" />
          <div className="learn-orbit orbit-two" />
          <div className="learn-art-card">
            <span className="art-card-label">THINK. LEARN. GROW.</span>
            <div className="art-code">
              <span>function</span> <b>learn</b>() {"{"}
              <br />
              &nbsp;&nbsp;keepPractising();
              <br />
              &nbsp;&nbsp;return <b>success</b>;
              <br />
              {"}"}
            </div>
            <div className="art-card-bottom">
              <span>01 / 08</span>
              <span>Keep going ✦</span>
            </div>
          </div>
          <span className="art-floating art-float-one">O(n)</span>
          <span className="art-floating art-float-two">{"{ }"}</span>
        </div>
      </section>

      <section className="learn-stats">
        <div className="learn-stat-card">
          <span className="learn-stat-icon">◈</span>
          <div>
            <p>Learning paths</p>
            <h2>08</h2>
            <span>Core DSA topics</span>
          </div>
        </div>
        <div className="learn-stat-card">
          <span className="learn-stat-icon">✓</span>
          <div>
            <p>Lessons completed</p>
            <h2>{completed.length}<small> / {totalLessons}</small></h2>
            <span>Keep the momentum</span>
          </div>
        </div>
        <div className="learn-stat-card learn-progress-stat">
          <span className="learn-stat-icon">↗</span>
          <div>
            <p>Your overall progress</p>
            <h2>{progress}%</h2>
            <div className="learn-progress-track">
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="learning-paths" id="learning-paths">
        <div className="learn-section-heading">
          <div>
            <span className="learn-eyebrow">THE ROADMAP</span>
            <h2>Choose your next concept.</h2>
            <p>Small steps today. Strong fundamentals tomorrow.</p>
          </div>
          <span className="topic-count">08 LEARNING PATHS</span>
        </div>

        <div className="learn-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="learn-topic-grid">
          {filteredTopics.map((topic, index) => {
            const finished = topic.lessons.filter((_, lessonIndex) =>
              isLessonCompleted(topic.id, lessonIndex)
            ).length;

            const topicProgress = Math.round(
              (finished / topic.lessons.length) * 100
            );

            return (
              <motion.article
                className={`learn-topic-card ${topic.color}`}
                key={topic.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
              >
                <div className="topic-card-top">
                  <span className="topic-number">{topic.number} / 08</span>
                  <span className="topic-icon">{topic.icon}</span>
                </div>

                <span className="topic-category">{topic.category}</span>
                <h3>{topic.title}</h3>
                <p className="topic-description">{topic.description}</p>

                <div className="topic-meta">
                  <span>{topic.level}</span>
                  <span>◷ {topic.duration}</span>
                  <span>{topic.lessons.length} lessons</span>
                </div>

                <div className="topic-progress-row">
                  <span>{finished} of {topic.lessons.length} completed</span>
                  <span>{topicProgress}%</span>
                </div>
                <div className="topic-progress-track">
                  <span style={{ width: `${topicProgress}%` }} />
                </div>

                <button
                  className="topic-open-btn"
                  onClick={() => openTopic(topic)}
                >
                  {topicProgress === 100 ? "Review topic" : "Start learning"}
                  <span>↗</span>
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="learn-bottom-note">
        <span>✦</span>
        <div>
          <h3>Consistency beats intensity.</h3>
          <p>
            You don't need to learn everything today. Just understand one
            concept better than yesterday.
          </p>
        </div>
      </section>

      <AnimatePresence>
        {selectedTopic && (
          <motion.div
            className="lesson-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLesson}
          >
            <motion.div
              className="lesson-modal"
              initial={{ opacity: 0, y: 25, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="lesson-modal-header">
                <div>
                  <span className="learn-eyebrow">
                    LEARNING PATH / {selectedTopic.number}
                  </span>
                  <h2>{selectedTopic.title}</h2>
                </div>
                <button
                  className="lesson-close-btn"
                  onClick={closeLesson}
                  aria-label="Close lesson"
                >
                  ×
                </button>
              </div>

              <div className="lesson-layout">
                <aside className="lesson-sidebar">
                  <span className="lesson-sidebar-label">YOUR LESSONS</span>
                  {selectedTopic.lessons.map((lesson, index) => (
                    <button
                      key={lesson.title}
                      className={activeLesson === index ? "active" : ""}
                      onClick={() => setActiveLesson(index)}
                    >
                      <span className="lesson-sidebar-number">
                        {isLessonCompleted(selectedTopic.id, index)
                          ? "✓"
                          : `0${index + 1}`}
                      </span>
                      {lesson.title}
                    </button>
                  ))}
                </aside>

                <div className="lesson-content">
                  <span className="lesson-content-label">
                    LESSON 0{activeLesson + 1}
                  </span>
                  <h3>{selectedTopic.lessons[activeLesson].title}</h3>
                  <p>{selectedTopic.lessons[activeLesson].content}</p>

                  <div className="lesson-example">
                    <span>EXAMPLE</span>
                    <pre>{selectedTopic.lessons[activeLesson].example}</pre>
                  </div>

                  <div className="lesson-takeaway">
                    <span>✦ KEY TAKEAWAY</span>
                    <p>{selectedTopic.lessons[activeLesson].takeaway}</p>
                  </div>

                  <div className="lesson-actions">
                    <button
                      className="lesson-complete-btn"
                      onClick={() =>
                        toggleComplete(selectedTopic.id, activeLesson)
                      }
                    >
                      {isLessonCompleted(selectedTopic.id, activeLesson)
                        ? "✓ Completed — undo"
                        : "Mark as completed ✓"}
                    </button>

                    {activeLesson < selectedTopic.lessons.length - 1 && (
                      <button
                        className="lesson-next-btn"
                        onClick={() => setActiveLesson((previous) => previous + 1)}
                      >
                        Next lesson →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Learn;
