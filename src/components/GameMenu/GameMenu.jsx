import { useState } from 'react';
import PlayerSprite from '../PlayerSprite/PlayerSprite';
import SocialLinks from './SocialLinks';
import ClassPicker from './ClassPicker';
import { count } from '../../count';
import resumePdf from '../../assets/Devanshu_Shekhar_Resume.pdf';
import { SCREENS } from './screens';
import './GameMenu.css';

const GameMenu = ({ current }) => {
    const [open, setOpen] = useState(false); // only small screens can close it

    return (
        <aside className={open ? 'game-menu open' : 'game-menu'}>
            <div className="game-menu-player">
                <PlayerSprite face className="game-menu-face" />
                <div>
                    <p className="game-menu-name">Devanshu Shekhar</p>
                    <a href="#" className="game-menu-back">◄ Home</a>
                </div>
                <button type="button" className="btn game-menu-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
            </div>
            <div className="game-menu-body">
                <nav aria-label="Sections" onClick={() => setOpen(false)}>
                    {SCREENS.map(({ id, label }) => (
                        <a key={id} href={`#${id}`} className="game-menu-link" aria-current={id === current ? 'page' : undefined}>
                            {label}
                        </a>
                    ))}
                </nav>
                <ClassPicker />
                <SocialLinks />
                <a className="btn btn-alt" href={resumePdf} download="Devanshu_Shekhar_Resume.pdf" onClick={() => count('resume')}>Resume</a>
            </div>
        </aside>
    );
};

export default GameMenu;
