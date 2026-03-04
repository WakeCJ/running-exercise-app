import { useState, useEffect } from "react";

export default function RunningExercise() {
    const [isRunning, setIsRunning] = useState(false);
    const [time, setTime] = useState(0);
    const [laps, setLaps] = useState([]);

    useEffect(() => {
        let interval = null;

        if (isRunning) {
            interval = setInterval(() => {
                setTime((prev) => prev + 10);
            }, 10);
        } else {
            clearInterval(interval);
        }

        return () => clearInterval(interval);
    }, [isRunning]);

    const formatTime = (ms) => {
        const minutes = Math.floor(ms / 60000);
        const seconds = Math.floor(ms % 60000 / 1000);
        const milliseconds = Math.floor((ms % 1000) / 10);

        return `${minutes}:${seconds.toString().padStart(2, "0")}.${milliseconds
            .toString()
            .padStart(2, "0")}`;
    };

    const handleLap = () => {
        setLaps([ ...laps, time]);
    };

    const handleReset = () => {
        setIsRunning(false);
        setTime(0);
        setLaps([]);
    };

 return (
    <div style={{ padding: 20 }}>
        <h2>Running Exercise</h2>

        <div style={{ fontSize: "2rem", marginBottom: 20 }}>
            {formatTime(time)}
        </div>

        <button onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? "Stop" : "Start"}
        </button>

        <button onClick={handleLap} disabled={!isRunning} style={{ marginLeft: 10}}>
            Lap
        </button>

        <button onClick={handleReset} style={{ marginLeft: 10 }}>
            Reset
        </button>

        <h3 style={{ marginTop: 20 }}>Laps</h3>
        <ul>
            {laps.map((lap, index) => (
                <li key={index}>
                    Lap {index + 1}: {formatTime(lap)}
                </li>
            ))}
        </ul>
    </div>
 );
}