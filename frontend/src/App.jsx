
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Snowflake, Sparkles, ArrowRight, Cat, Lock, CheckCircle
} from "lucide-react";
import "./App.css";

const API = `http://${window.location.hostname}:5000/api`;

const puzzles = [
 {
  id: 1,
  title: "THE GAMER",
  question: "Which game does SKY enjoy playing?",
  options: ["PUBG Mobile", "Free Fire", "Call of Duty", "Minecraft"],
  answer: "Free Fire"
},
  {
    id: 2,
    title: "THE BUDDY",
    question: "What does you call Ali?",
    options: ["Boss", "Legend", "Dude", "Champion"],
    answer: "Dude"
  },
  {
    id: 3,
    title: "THE CURIOUS CAT",
    question: "Which word describes SKY perfectly?",
    options: ["Sleepy", "Curious", "Silent", "Careless"],
    answer: "Curious"
  },
  {
    id: 4,
    title: "THE PERSONALITY",
    question: "Which qualities describe SKY?",
    options: [
      "Kind & straightforward",
      "Lazy & careless",
      "Quiet & rude",
      "Serious & arrogant"
    ],
    answer: "Kind & straightforward"
  }
];

function App() {
  const [stage, setStage] = useState("welcome");
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState("");

  async function verifyCode(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API}/access`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setToken(data.token);
      setStage("puzzle1");
    } catch (error) {
      setMessage(error.message || "Connection error!");
    } finally {
      setLoading(false);
    }
  }

  async function submitAnswer() {
    const puzzle = puzzles.find(
      (p) => `puzzle${p.id}` === stage
    );

    if (!puzzle || !selected) {
      setMessage("Select an answer first!");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API}/puzzle`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          puzzleId: puzzle.id,
          answer: selected
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setSelected("");

      if (puzzle.id === 4) {
  setStage("plotTwist");
} else {
        setStage(`puzzle${puzzle.id + 1}`);
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  const currentPuzzle = puzzles.find(
    (p) => `puzzle${p.id}` === stage
  );

  return (
    <main className="sky-page">

      {Array.from({ length: 35 }).map((_, i) => (
        <motion.div
          key={i}
          className="snow"
          initial={{ y: -20 }}
          animate={{ y: "110vh", x: [0, 30, -20, 0] }}
          transition={{
            duration: 10 + (i % 8),
            repeat: Infinity,
            delay: i * 0.2,
            ease: "linear"
          }}
          style={{ left: `${(i * 37) % 100}%` }}
        />
      ))}

      <header className="topbar">
        <span className="brand">
          <Snowflake size={18}/> SKY EXPERIENCE
        </span>
        <span className="edition">SPECIAL EDITION · 04 DEC</span>
      </header>

      <section className="hero">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            className="hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >

{stage === "plotTwist" && (
  <motion.div
    className="plot-twist"
    initial={{ opacity: 0, scale: 0.85 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.2 }}
  >
    <Sparkles size={42} />

    <p className="eyebrow">SYSTEM MESSAGE · 05</p>

    <h1>
      WAIT...
      <br />
      <span>NOT SO FAST.</span>
    </h1>

    <p className="description">
      You solved every mystery.
      <br />
      But you haven't discovered the real surprise.
    </p>

    <motion.div
      animate={{ rotate: [0, 8, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <Cat size={65} />
    </motion.div>

    <button
      className="enter-button"
      onClick={() => setStage("curiosity")}
    >
      DISCOVER WHAT'S NEXT
      <ArrowRight size={18} />
    </button>
  </motion.div>
)}


{stage === "curiosity" && (
  <motion.div
    className="curiosity-screen"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
  >
    <motion.div
      animate={{ rotate: [0, 12, -12, 0], y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <Cat size={75} strokeWidth={1.2} />
    </motion.div>

    <p className="eyebrow">UNEXPECTED DISCOVERY · 06</p>

    <h1>
      ONE LAST
      <br />
      <span>QUESTION.</span>
    </h1>

    <p className="description">
      A curious cat never stops exploring...
      <br />
      And we know someone just like that.
    </p>

    <div className="mystery-card">
      <Sparkles size={22} />
      <p>
        What if the best part of this night
        <br />
        hasn't even started yet?
      </p>
      <span>THE FINAL SECRET IS WAITING.</span>
    </div>

    <button
      className="enter-button"
      onClick={() => setStage("reveal")}
    >
      I'M READY FOR THE SURPRISE
      <ArrowRight size={18} />
    </button>

    <p className="tiny-note">
      NO MORE CLUES. JUST TRUST THE JOURNEY.
    </p>
  </motion.div>
)}



            {stage === "welcome" && (
              <>
                <Sparkles size={25}/>
                <p className="eyebrow">A LITTLE MYSTERY AWAITS</p>
                <h1>THE NIGHT<br/>BELONGS TO<br/><span>SKY.</span></h1>
                <p className="description">
                  Some nights are ordinary.<br/>
                  This one was made for someone extraordinary.
                </p>
                <button className="enter-button" onClick={() => setStage("access")}>
                  ENTER THE EXPERIENCE <ArrowRight size={18}/>
                </button>
              </>
            )}

            {stage === "access" && (
              <>
                <Lock size={42}/>
                <p className="eyebrow">PRIVATE ACCESS</p>
                <h2>THE SECRET GATE</h2>
                <p className="description">
                  Curious minds need a secret key.<br/>
                  Hint: Your birthday (DDMM).
                </p>

                <form className="access-form" onSubmit={verifyCode}>
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="0412"
                    maxLength={4}
                    inputMode="numeric"
                    required
                  />
                  <button className="enter-button" disabled={loading}>
                    {loading ? "VERIFYING..." : "UNLOCK THE SECRET"}
                    <ArrowRight size={18}/>
                  </button>
                </form>
              </>
            )}

            {currentPuzzle && (
              <>
                <Cat size={48}/>
                <p className="eyebrow">
                  MYSTERY {currentPuzzle.id} / 04
                </p>
                <h2>{currentPuzzle.title}</h2>
                <p className="description">
                  {currentPuzzle.question}
                </p>

                <div className="options-list">
                  {currentPuzzle.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`option-button ${
                        selected === option ? "selected" : ""
                      }`}
                      onClick={() => {
                        setSelected(option);
                        setMessage("");
                      }}
                    >
                      <span>{option}</span>
                      {selected === option && <CheckCircle size={18}/>}
                    </button>
                  ))}
                </div>

                <button
                  className="enter-button"
                  disabled={loading || !selected}
                  onClick={submitAnswer}
                >
                  {loading ? "CHECKING..." : "CONFIRM ANSWER"}
                  <ArrowRight size={18}/>
                </button>
              </>
            )}

            {stage === "reveal" && (
              <>
                <Sparkles size={45}/>
                <p className="eyebrow">ALL MYSTERIES SOLVED</p>
                <h1>HAPPY<br/><span>BIRTHDAY.</span></h1>
                <h2>SKY</h2>
                <p className="description">
                  Sudais Khan Yusufzoi<br/><br/>
                  A curious mind. A kind heart.<br/>
                  One month of friendship, and a memory worth celebrating.
                </p>
                <p className="coming-soon">THIS NIGHT IS YOURS.</p>
              </>
            )}

            {message && (
              <p className="error-message">{message}</p>
            )}

          </motion.div>
        </AnimatePresence>
      </section>

      <footer className="footer">
        <span>DESIGNED FOR SKY</span>
        <span>WINTER · 2026</span>
        <span>ONE NIGHT. ONE STORY.</span>
      </footer>

    </main>
  );
}

export default App;
