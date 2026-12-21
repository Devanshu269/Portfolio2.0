import { Calendar, MapPin } from 'lucide-react';
import './Work.css';

const Work = () => {
    const experiences = [
        {
            company: "Lowe's India",
            period: "Aug 2022 – Present",
            location: "Bengaluru, India",
            roles: [
                {
                    title: "Software Engineer",
                    period: "Oct 2024 – Present",
                    achievements: [
                        "Leading development initiatives and mentoring junior developers to architect scalable solutions for enterprise-level applications.",
                        "<strong>Architected and implemented a micro-frontend solution</strong> using Webpack Module Federation, consolidating 5 separate applications into a single host to dramatically improve performance, maintainability, and development efficiency.",
                        "Upgraded the core front-end technology stack by leveraging <strong>React.memo</strong> and <strong>useCallback</strong>, and conducted extensive code reviews—achieving a <strong>30% increase in performance</strong> and faster load times.",
                        "Implemented a comprehensive monitoring and deployment strategy using <strong>Grafana and Prometheus</strong> for real-time server health tracking, while driving Agile execution via Jira and Confluence.",
                        "Fostered cross-team collaboration to streamline best practices and technical decisions across the development lifecycle."
                    ],
                    tags: ["Micro-Frontends", "Webpack", "React.js", "Grafana", "Prometheus", "Spring Boot"]
                },
                {
                    title: "Associate Software Engineer",
                    period: "Aug 2022 – Oct 2024",
                    achievements: [
                        "Revamped the shipment tracking and pricing analysis interface, as well as intuitive <strong>React-based dashboards</strong> (like the Assortment Dashboard), <strong>boosting user satisfaction by 25%</strong> and improving on-time delivery visibility by 20%.",
                        "Developed a fully configurable <strong>file upload architecture</strong> with built-in UI validation, reducing implementation time for new uploads from 3 days to just 1 hour via modular automation.",
                        "Engineered robust <strong>RESTful Web Services</strong> utilizing <strong>Java and Spring Boot</strong>, streamlining critical data exchange with third-party applications and proactively resolving technical debt.",
                        "Successfully implemented secure <strong>SSO login</strong> architecture alongside early micro-frontend concepts, while providing critical on-call support for robust microservices."
                    ],
                    tags: ["React", "Java", "Spring Boot", "REST APIs", "SSO", "UI/UX"]
                }
            ]
        },
        {
            company: "Softnika Solutions",
            period: "May 2020 – June 2020",
            location: "Bengaluru, India",
            roles: [
                {
                    title: "Web Developer Intern",
                    period: "May 2020 – June 2020",
                    achievements: [
                        "Developed a comprehensive gaming platform using <strong>React</strong>, providing gamers with centralized access to game information, news, and purchasing options.",
                        "Implemented shopping cart functionality and a dynamic news feed featuring the latest <strong>Esports updates</strong> and game releases.",
                        "Engineered user-friendly interfaces enabling gamers to intuitively compare prices, browse game catalogs, and access both free and premium content.",
                        "Developed a secure <strong>user authentication system</strong> with account management, order tracking, and personalized game recommendations based on user preferences."
                    ],
                    tags: ["React", "HTML5", "CSS3", "JavaScript", "Authentication"]
                }
            ]
        }
    ];

    // Levels count up from the first job, so the newest role has the highest
    let level = experiences.flatMap(({ roles }) => roles).length;

    return (
        <section className="section">
            <p className="section-subtitle">Professional Journey</p>
            <h2 className="section-title">Work Experience</h2>

            {experiences.map(({ company, period, location, roles }) => (
                <article key={company} className="company rpg-window">
                    <header>
                        <h3>{company}</h3>
                        <p><Calendar size={18} /> {period}</p>
                        <p><MapPin size={18} /> {location}</p>
                    </header>
                    <div className="roles">
                        {roles.map((role, i) => (
                            <section key={role.title} className="role">
                                <span className="role-level">LV {level--}</span>
                                <h4>{role.title}</h4>
                                {roles.length > 1 && (
                                    <p className="role-period">
                                        {role.period}
                                        {i < roles.length - 1 && <span className="role-promotion">★ Promoted</span>}
                                    </p>
                                )}
                                <ul>
                                    {role.achievements.map(text => <li key={text} dangerouslySetInnerHTML={{ __html: text }} />)}
                                </ul>
                                <div className="tags">{role.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
                            </section>
                        ))}
                    </div>
                </article>
            ))}
        </section>
    );
};

export default Work;
