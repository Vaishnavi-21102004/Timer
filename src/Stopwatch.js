import React, { useState, useEffect } from "react";
import "./Stopwatch.css";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (time === 10) {
      const audio = new Audio("/song.mp3"); 
      audio.play().catch((err) => console.log("Audio play failed:", err));
    }
  }, [time]);
  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  const handleStartStop = () => {
    if (running) {
      setRunning(false);
      setTime(0);
    } else {
      setRunning(true);
      setTime(0);
    }
  };

  const handlePauseResume = () => {
    setRunning(!running);
  };

  return (
    <div className="stopwatch-container">
      <div className="stopwatch-time">Elapsed Time: {time}s</div>
      {!running ? (
        <button className="stopwatch-button" onClick={handleStartStop}>
          Start
        </button>
      ) : (
        <>
          <button className="stopwatch-button" onClick={handlePauseResume}>
            {running ? "Pause" : "Resume"}
          </button>
          <button className="stopwatch-button" onClick={handleStartStop}>
            Stop
          </button>
        </>
      )}
    </div>
  );
};

export default Stopwatch;
