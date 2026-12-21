import AskForm from '../AskMe/AskForm';
import Dog from '../AskMe/Dog';
import PlayerSprite from '../PlayerSprite/PlayerSprite';
import SocialLinks from '../GameMenu/SocialLinks';
import ClassPicker from '../GameMenu/ClassPicker';
import { count } from '../../count';
import resumePdf from '../../assets/Devanshu_Shekhar_Resume.pdf';
import './Hero.css';

const Hero = ({ ask, down }) => (
    <div className="hero">
        <header className="hero-header">
            <h1>Devanshu <span>Shekhar</span></h1>
            <div className="hero-role">
                <p>Full stack developer</p>
                <SocialLinks />
            </div>
            <div className="hero-row">
                <div className="hero-actions">
                    <a className="btn btn-alt" href={resumePdf} download="Devanshu_Shekhar_Resume.pdf" onClick={() => count('resume')}>Resume</a>
                    <a className="btn" href="#contact">Contact</a>
                </div>
                <nav className="hero-links" aria-label="Sections">
                    <a href="#work">Work</a>
                    <a href="#projects">Projects</a>
                    <a href="#skills">Skills</a>
                    <a href="#about">About Me</a>
                    <a href="#education">Education</a>
                    <a href="#certificates">Certificates</a>
                    <a href="#recommendations">Recognition</a>
                </nav>
            </div>
        </header>

        <div className="hero-player">
            <PlayerSprite className="hero-sprite" />
            <p className="hero-bubble rpg-window">Welcome to my rooftop! I'm Devanshu. Have a look around, or ask my dog anything.</p>
            <a href="#ask" className="hero-jacki" aria-label="Ask Jacki, my dog">
                <Dog sitting />
            </a>
            <ClassPicker />
        </div>

        <div className="hero-ask">
            <a href="#ask" className="hero-prompt">
                <Dog />
                {down ? "Jacki is down. He'll be back in some time." : 'Want to know more? Ask Jacki.'}
            </a>
            <AskForm ask={ask} down={down} />
        </div>
    </div>
);

export default Hero;
