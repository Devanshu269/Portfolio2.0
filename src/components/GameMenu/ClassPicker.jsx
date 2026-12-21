import { useState } from 'react';
import { useAudio } from '../../context/useAudio';
import { save } from '../../storage';
import './ClassPicker.css';

const CLASSES = ['warrior', 'mage', 'rogue']; // colours are in index.css

const ClassPicker = () => {
    const { playSfx } = useAudio();
    const [active, setActive] = useState(() => document.documentElement.dataset.theme);

    const pick = (name) => {
        document.documentElement.setAttribute('data-theme', name);
        save('portfolio-class', name);
        setActive(name);
        playSfx('victory');
    };

    return (
        <div className="class-picker" role="group" aria-label="Select class">
            <p>Select class</p>
            {CLASSES.map(name => (
                <button key={name} type="button" aria-pressed={name === active} onClick={() => pick(name)}>{name}</button>
            ))}
        </div>
    );
};

export default ClassPicker;
