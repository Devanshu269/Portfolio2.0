import { useState, useEffect } from 'react';
import PlayerSprite from '../PlayerSprite/PlayerSprite';
import scene from '../../assets/rooftop.png';
import './Loader.css';

// Text and how long it stays, in step with the 4.4s animation in Loader.css
const STEPS = [['Loading cartridge...', 1400], ['Loading portfolio...', 1400], ['Ready!', 1600]];

const Loader = ({ onStart }) => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (step < STEPS.length - 1) return setStep(step + 1);
            onStart();
        }, STEPS[step][1]);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps -- onStart changes every render
    }, [step]);

    // A tap anywhere skips it. The button is there for keyboards and screen readers.
    return (
        <div className="loader" onClick={onStart}>
            <div className="loader-room">
                <div className="loader-tv" aria-hidden="true">
                    <div>
                        <img src={scene} alt="" />
                        <p>Devanshu Shekhar</p>
                    </div>
                </div>
                <div className="loader-slot" aria-hidden="true">
                    <div className="loader-cartridge"><PlayerSprite face /></div>
                </div>
                <div className="loader-console">
                    <div className="loader-box" aria-hidden="true" />
                    <p role="status">{STEPS[step][0]}</p>
                    <div className="loader-track" aria-hidden="true"><div /></div>
                </div>
            </div>
            <button type="button" className="btn loader-skip">Skip ►</button>
        </div>
    );
};

export default Loader;
