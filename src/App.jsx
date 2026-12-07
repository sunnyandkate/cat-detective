import { useState, useEffect } from "react";
//import { cases } from "./data/cases";
import "./App.css";


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/cases";




function App() {
  const [cases, setCases] = useState([]);
  const [activeCaseId, setActiveCaseId] = useState(1);
  const [suspectIndex, setSuspectIndex] = useState(0);
  const [alibiIndex, setAlibiIndex] = useState(0);
  const [clueIndex, setClueIndex] = useState(0);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [isInfoOpen, setIsInfoOpen] = useState(false);


useEffect(() => {
  fetch(API_URL)
  .then((res) => res.json())
  .then((data) => setCases(data));
}, []);


  const activeCase = cases.find((c) => c.id === activeCaseId);
  if(!activeCase) return <p style={{ padding: "24px" }}>Loading case file...</p>;
  const currentSuspect = activeCase.suspects[suspectIndex];
  const currentAlibi = activeCase.alibis[alibiIndex];
  const currentClue = activeCase.clues[clueIndex];

  function handleSelectCase(id) {
    setActiveCaseId(id);
    setSuspectIndex(0);
    setAlibiIndex(0);
    setClueIndex(0);
    setSolved(false);
    setFeedback("");
  }

  function handleAccuse() {
    if (currentSuspect.id === activeCase.culpritId) {
      setSolved(true);
      setFeedback("");
    } else {
      setSolved(false);
      setFeedback("You are wrong! Check the clues again.");
    }
  }

  return (
    <div className="app-wrapper">
      {/* TOP MASTHEAD + CAT DETECTIVE INFO BUTTON */}
      <header className="masthead">
        <button className="info-btn" onClick={() => setIsInfoOpen(true)} title="Detective Handbook">
         <img src="images/cat-detective-export.png" alt="Cat Detective" />
         <span className="info-badge">INFO</span>
        </button>
        <h1>Cat Detective: The Case Files</h1>
        <p>
          CASE #0{activeCase.id} — {activeCase.subtitle}
        </p>
      </header>

      <main className="workspace">
        {/* CENTER GOLDEN-BROWN WOODEN DESK */}
        <section className="desk-surface">
          <div className="piles-row">
            {/* PILE 01: SUSPECTS */}
            <div
              className="pile"
              onClick={() =>
                setSuspectIndex((suspectIndex + 1) % activeCase.suspects.length)
              }
            >
              <span className="pile-tag">
                PILE 01 // {suspectIndex + 1} OF {activeCase.suspects.length} CARDS
              </span>
              <img
                className="suspect-avatar"
                src={currentSuspect.image}
                alt={currentSuspect.name}
                onError={(e) => (e.target.style.display = "none")}
              />
              <h3>{currentSuspect.name}</h3>
              <p>{currentSuspect.role}</p>
              <button
                className="accuse-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAccuse();
                }}
              >
                Accuse Suspect
              </button>
            </div>

            {/* PILE 02: ALIBIS */}
            <div
              className="pile"
              onClick={() =>
                setAlibiIndex((alibiIndex + 1) % activeCase.alibis.length)
              }
            >
              <span className="pile-tag">
                PILE 02 // {alibiIndex + 1} OF {activeCase.alibis.length} CARDS
              </span>
              <h3>Alibis</h3>
              <p>"{currentAlibi.statement}"</p>
              <span className="flip-hint">Click to cycle statements</span>
            </div>

            {/* PILE 03: CLUES */}
            <div
              className="pile"
              onClick={() =>
                setClueIndex((clueIndex + 1) % activeCase.clues.length)
              }
            >
              <span className="pile-tag">
                PILE 03 // {clueIndex + 1} OF {activeCase.clues.length} CARDS
              </span>
              <h3>Clues</h3>
              <p>{currentClue.text}</p>
              <span className="flip-hint">Click to inspect evidence</span>
            </div>
          </div>

          {/* RED YARN DESK BAR */}
          <div className="red-yarn-bar">
           
            <span>
              Compare the 3 piles to spot a lie, then click{" "}
              <strong>Accuse Suspect</strong> on the culprit's card.
            </span>
          </div>

          {/* WRONG GUESS FEEDBACK */}
          {feedback && <p className="feedback-msg">{feedback}</p>}

          {/* CASE SOLVED BANNER */}
          {solved && (
            <div className="win-banner">
              <h3>Case Solved!</h3>
              <p>{activeCase.winText}</p>
              <img
                src={activeCase.winImage}
                alt="Case Solved"
                onError={(e) => (e.target.style.display = "none")}
              />
            </div>
          )}
        </section>

        {/* RIGHT VERTICAL CASE SELECTOR RAIL */}
        <aside className="case-rail">
          <span className="rail-label">Select Case</span>
          {cases.map((c) => (
            <button
              key={c.id}
              className={c.id === activeCaseId ? "case-btn active" : "case-btn"}
              onClick={() => handleSelectCase(c.id)}
            >
              <small>CASE #0{c.id}</small>
              <div>{c.title.replace(/^Case \w+:\s*/, "")}</div>
            </button>
          ))}
        </aside>
      </main>

      {/* DETECTIVE HANDBOOK MODAL */}
      {isInfoOpen && (
        <div className="modal-backdrop" onClick={() => setIsInfoOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2>🐱 Detective Handbook</h2>
            <p>
              Flip through the 3 paper piles on the desk, spot contradictions
              between alibis and clues, and accuse the guilty suspect!
            </p>
            <button onClick={() => setIsInfoOpen(false)}>[ CLOSE ]</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
