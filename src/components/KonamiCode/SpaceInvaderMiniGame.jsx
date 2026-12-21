import { useState, useEffect } from 'react';
import { useAudio } from '../../context/AudioContext';
import './MiniGame.css';

const SpaceInvaderMiniGame = ({ onDefeat }) => {
    const { playSfx } = useAudio();
    const [health, setHealth] = useState(3);
    const [position, setPosition] = useState({ x: 50, y: 50 });
    const [defeated, setDefeated] = useState(false);

    useEffect(() => {
        if (defeated) return;
        
        const interval = setInterval(() => {
            setPosition({
                x: 10 + Math.random() * 80,
                y: 10 + Math.random() * 80
            });
        }, 800);

        return () => clearInterval(interval);
    }, [defeated]);

    const handleHit = () => {
        if (defeated) return;
        
        const newHealth = health - 1;
        setHealth(newHealth);
        
        if (newHealth <= 0) {
            setDefeated(true);
            playSfx('victory');
            setTimeout(onDefeat, 1000);
        } else {
            playSfx('jump');
        }
    };

    if (defeated) return null;

    return (
        <div className="boss-enemy-container" style={{ left: `${position.x}%`, top: `${position.y}%` }} onClick={handleHit}>
            <div className={`boss-sprite health-${health}`}>
                <div className="boss-health-bar">
                    <div className="health-fill" style={{ width: `${(health / 3) * 100}%` }}></div>
                </div>
                {/* CSS Pixel Art Invader */}
                <div className="invader-pixel-art"></div>
            </div>
        </div>
    );
};

export default SpaceInvaderMiniGame;
