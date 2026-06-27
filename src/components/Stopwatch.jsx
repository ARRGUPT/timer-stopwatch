import React, { useState, useEffect } from "react";

function formatStopwatch(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const centiseconds = Math.floor((ms % 1000) / 10);

  if (minutes > 0) {
    return `${minutes}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
  }

  return `${seconds}.${String(centiseconds).padStart(2, "0")}`;
}

function Stopwatch() {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setElapsedTime((prev) => prev + 10);
    }, 10);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  function handleReset() {
    setIsRunning(false);
    setElapsedTime(0);
  }

  return (
    <section className="timer-body">
      <div className="circle">
        <h1>{formatStopwatch(elapsedTime)}</h1>
      </div>

      <div className="bottom-actions">
        <button className="main-btn" onClick={() => setIsRunning(!isRunning)}>{isRunning ? "Ⅱ" : "▶"}</button>
        <button className="main-btn" onClick={handleReset}>↻</button>
      </div>
    </section>
  );

  return <div>Stopwatch</div>;
}

export default Stopwatch;
