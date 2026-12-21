import { useState } from 'react';

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

const StaticticLine = ({ text, value }) => {
    return (
        <p>
            {text} {value}
        </p>
    );
};

const Statistics = ({ good, neutral, bad }) => {
    const all = good + neutral + bad;
    const average = (good - bad) / all;
    const positive = 100 * (good / all);

    if (all === 0) {
        return <p>No feedback given</p>;
    }
    return (
        <div>
            <StaticticLine text="good" value={good} />
            <StaticticLine text="neutral" value={neutral} />
            <StaticticLine text="bad" value={bad} />
            <StaticticLine text="all" value={all} />
            <StaticticLine text="average" value={average} />
            <StaticticLine text="positive" value={positive + '%'} />
        </div>
    );
};

const App = () => {
    // save clicks of each button to its own state
    const [good, setGood] = useState(0);
    const [neutral, setNeutral] = useState(0);
    const [bad, setBad] = useState(0);

    return (
        <div>
            <h1>give feedback</h1>
            <Button onClick={() => setGood(good + 1)} text="good" />
            <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
            <Button onClick={() => setBad(bad + 1)} text="bad" />
            <h1>statistics</h1>
            <Statistics good={good} neutral={neutral} bad={bad} />
        </div>
    );
};

export default App;
