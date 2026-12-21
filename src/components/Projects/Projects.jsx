import { Github, ExternalLink, MessageSquare } from 'lucide-react';
import './Projects.css';

// Project Images
import imgAOT from '../../assets/projects/aot_project_1782574504692.webp';
import imgAmazon from '../../assets/projects/amazon_project_1782574533567.webp';
import imgNote from '../../assets/projects/note_project_1782574581552.webp';
import imgTodo from '../../assets/projects/todo_project_1782574593750.webp';
import imgHtmlMarkDown from '../../assets/projects/HtmlMarkDown.webp';
import imgRockPaperScissorGame from '../../assets/projects/rockPaperScissor.webp';
import imgJobJuggler from '../../assets/projects/jobJuggler.webp';
import imgJacki from '../../assets/projects/jacki.webp';

const PROJECTS = [
    {
        title: "Job Juggler",
        description: "A full-stack job application tracking platform designed to streamline the job search, featuring Kanban pipeline boards, interview scheduling, and analytics.",
        image: imgJobJuggler,
        tags: ["React", "JavaScript", "State Management", "Java", "Spring", "SQL"],
        github: "https://github.com/Devanshu269/JobTrackingApplication",
        live: "https://job-tracking-application-frontend.vercel.app/login"
    },
    {
        title: "Attack On Titan Universe",
        description: "A visually stunning, dynamic React web application that provides rich information, character details, and live data from the Attack on Titan universe.",
        image: imgAOT,
        tags: ["React", "CSS Modules", "REST API", "Framer Motion"],
        github: "https://github.com/Devanshu269/AttackOfTitan",
        live: "https://devanshu269.github.io/AttackOfTitan/"
    },
    {
        title: "Jacki, AI Portfolio Assistant",
        description: "The AI chat on this site. It answers from a fixed set of facts and says so when it doesn't know, with usage limits, tests and backup answers for when the AI is down.",
        image: imgJacki,
        tags: ["React", "JavaScript", "Cloudflare Workers", "AI"],
        github: "https://github.com/Devanshu269/Portfolio2.0/tree/main/worker",
        chat: true
    },
    {
        title: "Amazon Style Landing Page",
        description: "An e-commerce product landing page mimicking the robust design and structure of Amazon, featuring responsive product grids and interactive UI elements.",
        image: imgAmazon,
        tags: ["Frontend", "HTML5", "CSS3", "Responsive Design"],
        github: "https://github.com/Devanshu269/AmazonStyleProductlandingPage",
        live: "https://devanshu269.github.io/AmazonStyleProductlandingPage/"
    },
    {
        title: "Markdown to HTML Converter",
        description: "A modern, responsive web utility that converts Markdown text to HTML in real-time, featuring a live preview and support for multiple Markdown extensions.",
        image: imgHtmlMarkDown,
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Devanshu269/HTMLMarkDown",
        live: "https://codepen.io/editor/Nikozy/pen/01a17414-a4ed-7ded-a8a3-7c212f021ef1"
    },
    {
        title: "Rock Paper Scissors Game",
        description: "A classic Rock Paper Scissors game with a modern interface, featuring multiple game modes, score tracking, and smooth animations.",
        image: imgRockPaperScissorGame,
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Devanshu269/RockPaperScissorGame",
        live: "https://codepen.io/editor/Nikozy/pen/01a17415-f248-7905-82d5-fba8bf4d685f"
    },
    {
        title: "Task Note App",
        description: "A lightweight productivity application for managing notes and tasks, featuring intuitive state management and local storage integration.",
        image: imgNote,
        tags: ["React", "JavaScript", "State Management"],
        github: "https://github.com/Devanshu269/note",
        live: ""
    },
    {
        title: "Advanced To-Do Application",
        description: "A robust to-do list manager allowing users to track progress, categorize tasks, and maintain productivity.",
        image: imgTodo,
        tags: ["Frontend", "JavaScript", "CSS"],
        github: "https://github.com/Devanshu269/todo",
        live: ""
    },
];

const Projects = () => (
    <section className="section">
        <p className="section-subtitle">Load Game</p>
        <h2 className="section-title">Featured Projects</h2>

        <ul className="billboards">
            {PROJECTS.map(({ title, description, image, tags, github, live, chat }) => (
                <li key={title} className="billboard rpg-window">
                    <div className="billboard-lamps" aria-hidden="true"><i /><i /><i /></div>
                    <img src={image} alt="" />
                    <div className="billboard-text">
                        <h3>{title}</h3>
                        <p>{description}</p>
                        <div className="tags">{tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
                        <div className="billboard-links">
                            {chat && <a href="#ask" className="btn" aria-label="Chat with Jacki"><MessageSquare size={20} /> Chat</a>}
                            {live && (
                                <a href={live} target="_blank" rel="noreferrer" className="btn" aria-label={`Play ${title}`}>
                                    <ExternalLink size={20} /> Play
                                </a>
                            )}
                            <a href={github} target="_blank" rel="noreferrer" className="btn btn-alt" aria-label={`Source code of ${title}`}>
                                <Github size={20} /> Source
                            </a>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    </section>
);

export default Projects;
