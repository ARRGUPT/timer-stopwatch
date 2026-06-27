import { useState } from "react";
import Timer from "./components/Timer";
import Stopwatch from "./components/Stopwatch";
import "./App.css";

function App() {
  const [mode, setMode] = useState("timer");

  return (
    <main className={`app ${mode}`}>
      <div className="topbar">
        <div className="tabs">
          <button
            className={mode === "timer" ? "tab active" : "tab"}
            onClick={() => setMode("timer")}
          >
            ✓ Timer
          </button>

          <button
            className={mode === "stopwatch" ? "tab active" : "tab"}
            onClick={() => setMode("stopwatch")}
          >
            ◷ Stopwatch
          </button>
        </div>
      </div>

      {mode === "timer" ? <Timer /> : <Stopwatch />}
    </main>
  );
}

export default App;
