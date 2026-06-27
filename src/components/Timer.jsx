import React, { useState, useEffect } from "react";

const INITIAL_TIME = 10;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function Timer() {
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [initialTime, setInitialTime] = useState(INITIAL_TIME);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, timeLeft]);

  function addTime(seconds) {
    setTimeLeft((prev) => prev + seconds);
    setInitialTime((prev) => prev + seconds);
  }

  function handleReset() {
    setIsRunning(false);
    setTimeLeft(initialTime);
  }

  return (
    <section className="timer-body">
      <div>
        <h1>{formatTime(timeLeft)}</h1>

        <div className="add-buttons">
          <button onClick={() => addTime(30)}>+0:30</button>
          <button onClick={() => addTime(60)}>+1:00</button>
          <button onClick={() => addTime(300)}>+5:00</button>
        </div>
      </div>

      <div className="bottom-actions">
        <button className="main-btn" onClick={() => setIsRunning(!isRunning)}>{isRunning ? "Ⅱ" : "▶"}</button>
        <button className="main-btn" onClick={handleReset}>↻</button>
      </div>
    </section>
  );
}

export default Timer;
