import { useState, useEffect } from 'react';

const DialogueBox = ({ lines, typingSpeed }) => {
    const [current, setCurrent] = useState(0);
    const [typed, setTyped] = useState(0);
    const line = lines[current];
    const isLast = current === lines.length - 1;
    const isDone = typed >= line.length;

    const next = () => {
        setCurrent((current + 1) % lines.length);
        setTyped(0);
    };

    // Types one letter at a time, then moves on by itself
    useEffect(() => {
        const timer = isDone
            ? setTimeout(next, isLast ? 6000 : 3000)
            : setTimeout(() => setTyped(typed + 1), typingSpeed);
        return () => clearTimeout(timer);
    });

    return (
        <button type="button" className="dialogue rpg-window" onClick={() => (isDone ? next() : setTyped(line.length))}>
            <span className="dialogue-name">Devanshu</span>
            <span className="dialogue-lines">
                {/* Every line shares one cell, sized to the longest, so the box never changes height */}
                {lines.map((text, i) => (
                    <span key={text} className={i === current ? 'spoken' : undefined}>
                        {i === current ? text.slice(0, typed) : text}
                        {i === current && isDone && <span className="dialogue-arrow" aria-hidden="true"> {isLast ? '■' : '▼'}</span>}
                    </span>
                ))}
            </span>
        </button>
    );
};

export default DialogueBox;
