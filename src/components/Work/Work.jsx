import { useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import './Work.css';

// Phones show the first three points of a long list until asked for the rest
const Achievements = ({ achievements }) => {
    const [open, setOpen] = useState(false);
    const isLong = achievements.length > 4;

    return (
        <>
            <ul className={isLong && !open ? 'shortened' : undefined}>
                {achievements.map(text => <li key={text} dangerouslySetInnerHTML={{ __html: text }} />)}
            </ul>
            {isLong && (
                <button type="button" className="btn btn-alt role-more" aria-expanded={open} onClick={() => setOpen(!open)}>
                    {open ? 'Show less' : `Show ${achievements.length - 3} more`}
                </button>
            )}
        </>
    );
};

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
                        "Led a <strong>full UI redesign</strong> of the application in partnership with UX designers, rebuilding it on Lowe's Backyard design system and new frontend architecture standards to create a consistent, reusable component framework adopted across teams.",
                        "Built a <strong>Backend-for-Frontend (BFF) layer in Node.js</strong> to aggregate and optimize downstream API calls, reducing payload size and network requests for the React frontend.",
                        "Built a <strong>configurable file-upload pipeline</strong> end to end, from a validated React frontend to a Spring Boot service layer, cutting the time to onboard a new file configuration <strong>from 5 days to 1 day</strong>.",
                        "Developed and launched a location-specific capability framework across <strong>2,000 stores</strong>, enabling regional fulfillment rules and <strong>increasing the order fulfillment rate by 15%</strong>.",
                        "Upgraded the core frontend stack using React.memo and useCallback, achieving a <strong>30% increase in performance</strong> and faster load times.",
                        "<strong>Mentored junior developers</strong> through code reviews and technical guidance, raising code quality and best-practice adoption across teams."
                    ],
                    tags: ["React", "Node.js", "Spring Boot", "Design Systems", "Grafana", "Prometheus"]
                },
                {
                    title: "Associate Software Engineer",
                    period: "Aug 2022 – Oct 2024",
                    achievements: [
                        "<strong>Architected a micro-frontend platform</strong> using Webpack Module Federation, consolidating 5 independent applications into a single host app to improve performance and maintainability.",
                        "<strong>Modernized the item assortment management system</strong> with redesigned UI/UX workflows, improving operational consistency across all retail stores and increasing user engagement.",
                        "Revamped the shipment tracking and pricing analysis interface, <strong>boosting user satisfaction by 25%</strong> and improving on-time delivery visibility by 20%.",
                        "Introduced <strong>automated testing with Jest and Enzyme</strong>, increasing test coverage by 30% and reducing post-release defects by 25%.",
                        "Engineered <strong>RESTful web services in Java and Spring Boot</strong>, streamlining data exchange with third-party applications.",
                        "Consolidated <strong>Vault secret updates</strong> from 15 services down to 2, reducing manual effort and simplifying the team's deployment workflow.",
                        "Implemented secure <strong>SSO login</strong> and provided on-call support for the microservices."
                    ],
                    tags: ["Micro-Frontends", "Webpack", "React", "Java", "Spring Boot", "REST APIs", "Jest", "SSO"]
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
                        "Developed a comprehensive gaming platform using <strong>React, PHP and SQL</strong>, providing gamers with centralized access to game information, news, and purchasing options.",
                        "Implemented shopping cart functionality and a dynamic news feed featuring the latest <strong>Esports updates</strong> and game releases.",
                        "Engineered user-friendly interfaces enabling gamers to intuitively compare prices, browse game catalogs, and access both free and premium content.",
                        "Developed a secure <strong>user authentication system</strong> with account management, order tracking, and personalized game recommendations based on user preferences."
                    ],
                    tags: ["React", "PHP", "SQL", "JavaScript", "HTML5", "CSS3", "Authentication"]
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
                                <Achievements achievements={role.achievements} />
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
