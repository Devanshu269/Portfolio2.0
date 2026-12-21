import AskForm from '../AskMe/AskForm';
import DevBit from '../AskMe/DevBit';
import PlayerSprite from '../PlayerSprite/PlayerSprite';
import SocialLinks from '../GameMenu/SocialLinks';
import ClassPicker from '../GameMenu/ClassPicker';
import resumePdf from '../../assets/Devanshu_Shekhar_Resume.pdf';
import './Hero.css';

const GREETING = "Hi, I'm Devanshu! I'm a software engineer at Lowe's India.";

const Hero = ({ ask }) => (
    <div className="hero">
        <header className="hero-header">
            <h1>Devanshu <span>Shekhar</span></h1>
            <div className="hero-role">
                <p>Full stack developer</p>
                <SocialLinks />
            </div>
            <nav className="hero-links" aria-label="Sections">
                <a className="btn btn-alt" href={resumePdf} download="Devanshu_Shekhar_Resume.pdf">Resume</a>
                <a className="btn" href="#contact">Contact</a>
                <a href="#work">Work</a>
                <a href="#projects">Projects</a>
                <a href="#skills">Skills</a>
                <a href="#about">About Me</a>
                <a href="#education">Education</a>
                <a href="#certificates">Certificates</a>
                <a href="#recommendations">Recognition</a>
            </nav>
        </header>

        <div className="hero-player">
            <button type="button" className="hero-avatar" aria-label={GREETING}>
                <PlayerSprite className="hero-sprite" />
            </button>
            <p className="hero-hint" aria-hidden="true">...</p>
            <p className="hero-bubble rpg-window" aria-hidden="true">{GREETING}</p>
            <ClassPicker />
        </div>

        <div className="hero-ask">
            <a href="#ask" className="hero-devbit">
                <DevBit />
                Want to know more? Ask DevBit.
            </a>
            <AskForm ask={ask} />
        </div>
    </div>
);

export default Hero;
