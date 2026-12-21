import { Gamepad2, Tv, Heart } from 'lucide-react';
import PlayerSprite from '../PlayerSprite/PlayerSprite';
import DialogueBox from './DialogueBox';
import './About.css';

const LINES = [
    "A passionate Software Engineer who treats every project like a boss fight — strategize, execute, and ship. My expertise spans both front-end and back-end development.",
    "When I'm not coding, you'll find me sharpening my problem-solving abilities through DSA challenges on platforms like Scaler and LeetCode.",
    "In my downtime, I unwind by diving into competitive FPS games (mainly Valorant), catching up on the latest anime arcs, or reading manga chapters. I approach every challenge with a relentless drive to win."
];

const INTERESTS = [
    { icon: <Gamepad2 />, label: "Valorant & FPS", desc: "Immortal rank grinder, clutch specialist" },
    { icon: <Tv />, label: "Shonen Anime", desc: "Black Clover, AoT, JJK — storytelling fuel" },
    { icon: <Heart />, label: "Badminton", desc: "For agility & mental sharpness" }
];

const About = () => (
    <section className="section section-stage">
        <p className="section-subtitle">Character Lore</p>
        <h2 className="section-title">Beyond the Code</h2>

        <DialogueBox typingSpeed={25} lines={LINES} />

        <div className="about-ledge">
            <PlayerSprite className="about-sprite" />
            <div>
                <h3 className="about-label">Side Quests & Hobbies</h3>
                <ul className="interests">
                    {INTERESTS.map(({ icon, label, desc }) => (
                        <li key={label} className="interest rpg-window">
                            <span className="icon-tile">{icon}</span>
                            <h4>{label}</h4>
                            <p>{desc}</p>
                        </li>
                    ))}
                </ul>
                <blockquote className="about-quote">
                    "The moment you think of giving up, think of the reason why you held on so long." — Natsu Dragneel
                </blockquote>
            </div>
        </div>
    </section>
);

export default About;
