import { Github, ExternalLink, MessageSquare } from 'lucide-react';
import './Projects.css';

// Project Images
import imgAOT from '../../assets/projects/aot_project_1782574504692.webp';
import imgHtmlMarkDown from '../../assets/projects/HtmlMarkDown.webp';
import imgRockPaperScissorGame from '../../assets/projects/rockPaperScissor.webp';
import imgJobJuggler from '../../assets/projects/jobJuggler.webp';
import imgJacki from '../../assets/projects/jacki.webp';

// The first two are the main ones and tell a story. The rest have a short description.
const PROJECTS = [
    {
        title: "Job Juggler",
        story: [
            ["Problem", "A job search gets scattered across tabs, emails and spreadsheets."],
            ["What I built", "One place to track it all: a Kanban board, interview rounds, resumes, reminders and analytics, with Google and GitHub sign-in."],
            ["Hardest part", "Getting email delivered. The host blocks SMTP, so password resets and reminders go through the Gmail API instead."],
        ],
        image: imgJobJuggler,
        tags: ["React", "Java", "Spring Boot", "MySQL"],
        github: "https://github.com/Devanshu269/JobTrackingApplication",
        live: "https://job-tracking-application-frontend.vercel.app/login"
    },
    {
        title: "Jacki, AI Portfolio Assistant",
        story: [
            ["Problem", "Recruiters have specific questions, and a resume can't answer back."],
            ["What I built", "The AI chat on this site, with usage limits, tests and backup answers for when the AI is down."],
            ["Hardest part", "Stopping it from making things up. It answers only from a fixed set of facts, and says so when it doesn't know."],
        ],
        image: imgJacki,
        tags: ["React", "JavaScript", "Cloudflare Workers", "AI"],
        github: "https://github.com/Devanshu269/Portfolio2.0/tree/main/worker",
        chat: true
    },
    {
        title: "Attack On Titan Universe",
        description: "A fan site for the anime. Browse characters, titans, episodes and cast, with live data from two public APIs.",
        image: imgAOT,
        tags: ["React", "CSS Modules", "REST API", "Framer Motion"],
        github: "https://github.com/Devanshu269/AttackOfTitan",
        live: "https://devanshu269.github.io/AttackOfTitan/"
    },
    {
        title: "Markdown to HTML Converter",
        description: "Turns Markdown into HTML as you type, with a live preview and one-click copy or download. I wrote the parser myself, without a library.",
        image: imgHtmlMarkDown,
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Devanshu269/HTMLMarkDown",
        live: "https://codepen.io/editor/Nikozy/pen/01a17414-a4ed-7ded-a8a3-7c212f021ef1"
    },
    {
        title: "Rock Paper Scissors Game",
        description: "Play against the computer, first to 3, 5, 7 or 10. It has win streaks, a match history and keyboard controls.",
        image: imgRockPaperScissorGame,
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Devanshu269/RockPaperScissorGame",
        live: "https://codepen.io/editor/Nikozy/pen/01a17415-f248-7905-82d5-fba8bf4d685f"
    },
];

const Projects = () => (
    <section className="section">
        <p className="section-subtitle">Load Game</p>
        <h2 className="section-title">Featured Projects</h2>

        <ul className="billboards">
            {PROJECTS.map(({ title, story, description, image, tags, github, live, chat }) => (
                <li key={title} className="billboard rpg-window">
                    <div className="billboard-lamps" aria-hidden="true"><i /><i /><i /></div>
                    <img src={image} alt="" />
                    <div className="billboard-text">
                        <h3>{title}</h3>
                        {story ? (
                            <dl>
                                {story.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
                            </dl>
                        ) : <p>{description}</p>}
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
