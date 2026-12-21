import { useState, useEffect } from 'react';
import PlayerSprite from '../PlayerSprite/PlayerSprite';
import './Loader.css';

const STEPS = ['Generating world...', 'Compiling quests...', 'Equipping gear...', 'Starting game...'];

const Loader = ({ onStart }) => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (step < STEPS.length - 1) return setStep(step + 1);
            onStart();
        }, 350);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps -- onStart changes every render
    }, [step]);

    return (
        <div className="loader" role="status">
            <PlayerSprite className="loader-sprite" />
            <p>{STEPS[step]}</p>
            <div className="loader-track"><div style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
        </div>
    );
};

export default Loader;
