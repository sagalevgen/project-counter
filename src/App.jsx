import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import './App.css';

const fireConfetti = () => {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
    });
};

function App() {
    const [count, setCount] = useState(
        () => Number(localStorage.getItem('count')) || 0,
    );
    const [theme, setTheme] = useState(
        localStorage.getItem('theme') || 'light',
    );
    const [step, setStep] = useState(1);

    useEffect(() => {
        document.body.className = theme;
        localStorage.setItem('theme', theme);
        localStorage.setItem('count', count);
    }, [theme, count]);

    const changeCount = (value) => {
        const newCount = value === 'reset' ? 0 : count + value;
        setCount(newCount);

        if (newCount !== 0 && newCount % 10 === 0) {
            fireConfetti();
        }
    };

    const handleStepChange = (e) => {
        const newStep = parseInt(e.target.value);
        setStep(isNaN(newStep) || newStep < 1 ? 1 : newStep);
    };

    return (
        <div className="counter-container">
            <button
                className="theme-toggle"
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
                {theme === 'light' ? '🌙 Night' : '☀️ Day'}
            </button>

            <h1>Smart Counter</h1>
            <div className="display">{count}</div>

            <div className="step-control">
                <label htmlFor="step-input">Шаг: </label>
                <input
                    id="step-input"
                    type="number"
                    value={step}
                    onChange={handleStepChange}
                    min="1"
                />
            </div>

            <div className="controls">
                <button onClick={() => changeCount(-step)}>-{step}</button>
                <button onClick={() => changeCount('reset')}>Reset</button>
                <button onClick={() => changeCount(step)}>+{step}</button>
            </div>
        </div>
    );
}

export default App;
