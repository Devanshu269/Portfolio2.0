import { useState } from 'react';
import PlayerSprite from '../PlayerSprite/PlayerSprite';
import './Education.css';

// Newest first here, shown oldest to newest
const STAGES = [
    {
        level: "Master's",
        degree: "Master of Science in Computer Science",
        period: "Sept 2024 – Aug 2026",
        institution: "Woolf University",
        description: "A rigorous, project-based postgraduate degree focused on advanced systems engineering and computational thinking. Specializing in state-of-the-art sub-areas including Artificial Intelligence & Machine Learning and Cloud & Full Stack Development.",
        accreditation: [
            "Malta - EQF7",
            "Switzerland - EQF7",
            "Wisconsin - Postgraduate"
        ],
        details: {
            "Workload": "2250 Hours (90 ECTS)",
            "Standard Length": "22 Months",
            "Mode": "Fully Online",
            "Capstone Project": "30 ECTS Advanced Applied CS"
        }
    },
    {
        level: "Bootcamp",
        degree: "Scaler BootCamp",
        period: "Sept 2021 – March 2023",
        institution: "Scaler Academy",
        description: "Specialized training focus on Data Structures & Algorithms (DSA) and advanced Frontend Development.",
        accreditation: [
            "Advanced DSA Certified",
            "Full Stack Specialization",
            "System Design Certified"
        ],
        details: {
            "Format": "Mentorship & Live Interactive Sessions",
            "Core Focus": "Algorithmic Problem Solving & System Architectures",
            "Key Technologies": "React.js, Node.js, JavaScript (ES6+)",
            "Methodology": "Industry-Led Projects & Peer Coding"
        }
    },
    {
        level: "Bachelor's",
        degree: "Bachelor of Engineering (CS)",
        period: "Aug 2017 – Aug 2021",
        institution: "AMC Engineering College",
        description: "Computer Science and Engineering. Built a strong foundation in core computer science principles.",
        accreditation: [
            "VTU Affiliated",
            "AICTE Approved"
        ],
        details: {
            "Specialization": "Computer Science & Engineering",
            "Key Coursework": "OS, DBMS, Computer Networks, Software Engineering",
            "Capstone": "Full-Stack Web Development Major Project",
            "Duration": "4 Years (Full-Time Degree)"
        }
    },
    {
        level: "School",
        degree: "Higher Secondary Education",
        period: "2015 – 2017",
        institution: "Resonance International School",
        description: "Science Stream. Developed analytical and problem-solving skills early on.",
        accreditation: [
            "Science & Mathematics Stream"
        ],
        details: {
            "Major Subjects": "Physics, Chemistry, Mathematics, Computer Science",
            "Foundational Skills": "Advanced Mathematics & Intro to Programming (C++)",
            "Duration": "2 Years"
        }
    }
].reverse();

const Education = () => {
    const [current, setCurrent] = useState(STAGES.length - 1);

    return (
        <section className="section section-stage">
            <p className="section-subtitle">Academic Path</p>
            <h2 className="section-title">Education History</h2>

            {/* All stages share one cell, so the tallest sets the height and nothing jumps */}
            <div className="edu rpg-window" aria-live="polite">
                {STAGES.map(({ degree, period, institution, description, accreditation, details }, i) => (
                    <article key={degree} className={i === current ? 'open' : undefined}>
                        <header>
                            <h3>{degree}</h3>
                            <p>{institution}, {period}</p>
                        </header>
                        <p>{description}</p>
                        <div className="tags">{accreditation.map(name => <span key={name} className="tag">{name}</span>)}</div>
                        <dl>
                            {Object.entries(details).map(([label, value]) => (
                                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                            ))}
                        </dl>
                    </article>
                ))}
            </div>

            <div className="skyline">
                {STAGES.map(({ level, period, institution }, i) => (
                    <button key={level} type="button" className="building" aria-pressed={i === current} onClick={() => setCurrent(i)}>
                        {i === current && <PlayerSprite className="building-player" />}
                        {i === STAGES.length - 1 && <span className="building-flag" />}
                        <span className="building-sign">{level}</span>
                        <span className="building-period">{period.replace(/[A-Za-z]+ /g, '')}</span>
                        <span className="building-school">{institution}</span>
                    </button>
                ))}
            </div>
        </section>
    );
};

export default Education;
