import { useState, useEffect } from 'react';

const READING_TIME = 7000;

const DialogueBox = ({ lines, typingSpeed }) => {
    const [current, setCurrent] = useState(0);
    const [typed, setTyped] = useState(0);
    const [auto, setAuto] = useState(true); // off for good once the visitor turns the pages
    const line = lines[current];
    const isLast = current === lines.length - 1;
    const isDone = typed >= line.length;

    const go = (step) => {
        setCurrent((current + step + lines.length) % lines.length);
        setTyped(0);
    };

    const turn = (step) => {
        setAuto(false);
        go(step);
    };

    // Types a few letters at a time, then leaves time to read before moving on
    useEffect(() => {
        if (isDone && !auto) return;
        const timer = isDone
            ? setTimeout(() => go(1), READING_TIME)
            : setTimeout(() => setTyped(typed + 4), typingSpeed);
        return () => clearTimeout(timer);
    });

    return (
        <div className="dialogue rpg-window">
            <div className="dialogue-head">
                <span className="dialogue-name">Devanshu</span>
                <div className="dialogue-nav">
                    <button type="button" aria-label="Previous message" onClick={() => turn(-1)}>◄</button>
                    <span>{current + 1} of {lines.length}</span>
                    <button type="button" aria-label="Next message" onClick={() => turn(1)}>►</button>
                </div>
            </div>
            <button type="button" className="dialogue-lines" onClick={() => (isDone ? turn(1) : setTyped(line.length))}>
                {/* Every line shares one cell, sized to the longest, so the box never changes height */}
                {lines.map((text, i) => (
                    <span key={text} className={i === current ? 'spoken' : undefined}>
                        {i === current ? text.slice(0, typed) : text}
                        {i === current && isDone && <span className="dialogue-arrow" aria-hidden="true"> {isLast ? '■' : '▼'}</span>}
                    </span>
                ))}
            </button>
        </div>
    );
};

export default DialogueBox;
