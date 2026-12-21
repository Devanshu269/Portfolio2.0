import { useState } from 'react';
import {
    FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaJava, FaPython, FaGitAlt, FaJs, FaGithub, FaCode, FaTasks
} from 'react-icons/fa';
import {
    SiNextdotjs, SiTailwindcss, SiSass, SiSpringboot,
    SiPostgresql, SiMysql, SiRedux, SiJira, SiTypescript
} from 'react-icons/si';
import { BiNetworkChart } from 'react-icons/bi';
import './Skills.css';
import { useAudio } from '../../context/AudioContext';

const SKILLS = [
    { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26", type: "Core Foundation", stats: "+100 Structure", desc: "The skeletal structure of every web-based entity." },
    { name: "CSS3", icon: <FaCss3Alt />, color: "#3C9CD7", type: "Visual Paint", stats: "+100 Aesthetics", desc: "Adds beauty, color, and layout to the structural bones." },
    { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E", type: "Core Logic", stats: "+100 Interactivity, +80 Event Handling", desc: "The versatile magic that brings the web to life." },
    { name: "React.js", icon: <FaReact />, color: "#61DAFB", type: "Legendary Framework", stats: "+50 UI Speed, +30 Component Reusability", desc: "Construct dynamic Single Page Applications without breaking a sweat." },
    { name: "Redux", icon: <SiRedux />, color: "#A98BE0", type: "State Manager", stats: "+80 Global State, +40 Predictability", desc: "A predictable state container for maintaining order in complex JavaScript apps." },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4", type: "Utility Armor", stats: "+80 Styling Speed", desc: "Rapidly build modern websites without ever leaving your HTML." },
    { name: "SASS", icon: <SiSass />, color: "#CC6699", type: "Styling Relic", stats: "+40 CSS Logic", desc: "CSS with superpowers. Variables, nesting, and mixins." },
    { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", type: "Strict Typings", stats: "+80 Type Safety, +40 Dev Speed", desc: "A strongly typed superset of JavaScript that prevents bugs before they happen." },
    { name: "Node.js", icon: <FaNodeJs />, color: "#339933", type: "Rare Environment", stats: "+60 Async I/O, +40 Backend Speed", desc: "Allows execution of JavaScript magic outside the browser." },
    { name: "Java", icon: <FaJava />, color: "#F89820", type: "Ancient Magic", stats: "+80 Enterprise Scalability, +50 OOP", desc: "A highly durable backend spell. Grants immense cross-platform dominance." },
    { name: "Spring Boot", icon: <SiSpringboot />, color: "#6DB33F", type: "Mythic Tool", stats: "+90 Microservice Synergy", desc: "Rapidly brew production-ready stand-alone Spring applications." },
    { name: "Python", icon: <FaPython />, color: "#3776AB", type: "Versatile Scroll", stats: "+70 Scripting, +80 Data Magic", desc: "An elegant, readable language perfect for quick scripts and ML." },
    { name: "PostgreSQL", icon: <SiPostgresql />, color: "#7C9BF5", type: "Relational Vault", stats: "+90 Data Integrity, +40 Query Speed", desc: "A rock-solid open-source vault for storing critical quest data." },
    { name: "MySQL", icon: <SiMysql />, color: "#6CB4DD", type: "Standard Vault", stats: "+80 Reliability, +50 Speed", desc: "The classic choice for tabular data storage." },
    { name: "Git/GitHub", icon: <FaGithub />, color: "#FFFFFF", type: "Time Machine", stats: "+100 Version Control", desc: "Allows you to travel back in time to fix critical mistakes and collaborate globally." },
    { name: "DSA", icon: <FaCode />, color: "#FFD700", type: "Core Fundamentals", stats: "+100 Problem Solving", desc: "The fundamental building blocks for writing highly optimized and efficient spells." },
    { name: "Agile", icon: <SiJira />, color: "#2684FF", type: "Quest Methodology", stats: "+80 Sprint Speed", desc: "An iterative approach to delivering high-quality software in fast-paced environments." },
];

const CONSTELLATIONS = {
    'Front end': ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Redux', 'Tailwind CSS', 'SASS'],
    'Back end': ['Node.js', 'Java', 'Spring Boot', 'Python'],
    'Data': ['PostgreSQL', 'MySQL'],
    'Craft': ['Git/GitHub', 'DSA', 'Agile'],
};

const Skills = () => {
    const { playSfx } = useAudio();
    const [active, setActive] = useState(SKILLS.find(({ name }) => name === 'React.js'));

    const inspect = (skill) => {
        if (skill === active) return;
        setActive(skill);
        playSfx('pipe');
    };

    return (
        <section className="section">
            <p className="section-subtitle">Character Stats</p>
            <h2 className="section-title">Inventory & Skills</h2>

            <div className="item-info rpg-window" aria-live="polite">
                <span className="item-icon" style={{ color: active.color }}>{active.icon}</span>
                <div>
                    <h3>{active.name}</h3>
                    <p className="item-type">{active.type}</p>
                </div>
                <div>
                    <p>{active.desc}</p>
                    <p className="item-stats">{active.stats}</p>
                </div>
            </div>

            <div className="sky">
                {Object.entries(CONSTELLATIONS).map(([group, names]) => (
                    <div key={group}>
                        <h3>{group}</h3>
                        <div className="constellation">
                            {names.map(name => SKILLS.find(skill => skill.name === name)).map(skill => (
                                <button
                                    key={skill.name}
                                    type="button"
                                    aria-pressed={skill === active}
                                    onMouseEnter={() => inspect(skill)}
                                    onFocus={() => inspect(skill)}
                                    onClick={() => inspect(skill)}
                                >
                                    <span style={{ color: skill.color }}>{skill.icon}</span>
                                    {skill.name}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
