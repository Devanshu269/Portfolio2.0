import { useState } from 'react';
import { Trophy } from 'lucide-react';
import './Recommendations.css';

import avatarAnuja from '../../assets/avatar-anuja.webp';
import avatarParshant from '../../assets/avatar-parshant.webp';
import avatarSabareesh from '../../assets/avatar-sabareesh.webp';
import avatarAmit from '../../assets/avatar-amit.webp';
import avatarSoumendu from '../../assets/avatar-soumendu.webp';
import avatarRishindra from '../../assets/avatar-rishindra.webp';
import avatarSaswata from '../../assets/avatar-saswata.webp';

const AWARDS = [
    { title: "Team Excellence Award", times: 2, reason: "Timely delivery, thorough testing and decisive leadership in high-risk situations." },
    { title: "Individual Spot Award", times: 3, reason: "Delivering diverse features on time, working closely with development, testing and support." },
];

// `highlight` is a line taken word for word from `content`
const TESTIMONIALS = [
    {
        name: "Anuja Nayak",
        role: "Engineering Manager (Manager)",
        avatar: avatarAnuja,
        highlight: "a dependable, high-ownership engineer who consistently delivered on complex, high-impact projects",
        content: "I had the pleasure of managing Devanshu for a year, and he stood out as a dependable, high-ownership engineer who consistently delivered on complex, high-impact projects like Bulk UI updates, Smart Sourcing, Node Capabilities, and the File Upload system. He balances feature delivery with proactive tech debt resolution and is often the first to jump in during on-call situations, ensuring system stability and an excellent customer experience. Devanshu pairs strong technical execution with a collaborative, customer-first mindset. He mentors peers, communicates thoughtfully, and goes the extra mile to simplify long-term complexity."
    },
    {
        name: "Parshant Sharma",
        role: "Full Stack Developer (Senior Colleague)",
        avatar: avatarParshant,
        highlight: "His problem-solving skills are top-notch, and he thrives in tackling complex challenges.",
        content: "I had the pleasure of working with Devanshu Shekhar for around 18 months on the NodeStar project, and I can confidently say that he is an exceptional professional. Devanshu was instrumental in working on the frontend, and his ability to handle edge case scenarios was impressive. He consistently demonstrated a high level of proficiency in his work, delivering high-quality results on time. His problem-solving skills are top-notch, and he thrives in tackling complex challenges."
    },
    {
        name: "R D Sabareesh",
        role: "Building CodeKarma (Team Lead)",
        avatar: avatarSabareesh,
        highlight: "He often operates at a level well above his designation",
        content: "I have had the pleasure of working closely with Devanshu, a highly skilled and enthusiastic full-stack developer. His passion for both frontend and backend development is evident in his continuous efforts to optimize solutions and enhance user interfaces. Beyond his technical expertise, Devanshu's commitment to collaboration and teamwork is remarkable. He often operates at a level well above his designation, showcasing leadership and forward-thinking capabilities."
    },
    {
        name: "Amit Kumar",
        role: "Senior Software Engineer @ Lowe's India (Senior Colleague)",
        avatar: avatarAmit,
        highlight: "What truly sets Devanshu apart is his natural leadership ability.",
        content: "I've had the privilege of working closely with Devanshu on a variety of projects in our current organization, and I continue to be impressed by his dedication, technical expertise, and ability to deliver high-quality work on time. What truly sets Devanshu apart is his natural leadership ability. He possesses the qualities of an excellent manager, demonstrating strong decision-making skills, effective communication, and the ability to inspire and guide his team toward achieving shared goals."
    },
    {
        name: "Soumendu Das",
        role: "SSE @ Albertsons Companies India (Senior Colleague)",
        avatar: avatarSoumendu,
        highlight: "his contributions have been invaluable",
        content: "It has been truly rewarding to witness his journey from an ASE to an SE. His unwavering dedication to learning and growth is both inspiring and commendable. Having had the privilege of mentoring him and collaborating on numerous key features for our project, I can confidently say that his contributions have been invaluable. What stands out most is his ability to step beyond his defined role, taking on multiple responsibilities and consistently delivering with excellence."
    },
    {
        name: "Rishindra Mani Katiyar",
        role: "SDE-2: Tech @ Albertsons Companies India (Senior Colleague)",
        avatar: avatarRishindra,
        highlight: "he fills the gap between frontend and backend development",
        content: "I had the pleasure of working with Devanshu at Lowe's where he truly excelled in full stack development. Devanshu is known for his ability to create user-friendly and responsive user interfaces, with his work on React-based dashboards like the Assortment Dashboard increasing user engagement and operational efficiency. What really makes him a cut above is that he fills the gap between frontend and backend development to ensure user-centric solutions using modern technologies."
    },
    {
        name: "Saswata Rakshit",
        role: "User Experience Designer @ QSC (Senior Colleague)",
        avatar: avatarSaswata,
        highlight: "a quick learner who easily grasped complex concepts",
        content: "I had the pleasure of working with Devanshu on various projects, where he consistently delivered high-quality work within deadlines. He is a quick learner who easily grasped complex concepts such as micro-frontend architecture, SSO login architecture, and other business requirements, implementing them seamlessly in real-time projects. Devanshu is a dependable team player and would be a valuable asset to any development team."
    }
];

const Teammates = () => {
    const [current, setCurrent] = useState(0);
    const { name, role, avatar, highlight, content } = TESTIMONIALS[current];

    return (
        <>
            <div className="fighter rpg-window">
                <img key={name} src={avatar} alt="" />
                <div>
                    <h3>{name}</h3>
                    <p>{role}</p>
                </div>
                <p className="fighter-line">"{highlight}"</p>
            </div>

            <div className="roster">
                {TESTIMONIALS.map((person, i) => (
                    <button key={person.name} type="button" aria-pressed={i === current} aria-label={`Read what ${person.name} says`} onClick={() => setCurrent(i)}>
                        <img src={person.avatar} alt="" />
                    </button>
                ))}
            </div>

            <blockquote className="fighter-quote rpg-window" aria-live="polite">"{content}"</blockquote>
        </>
    );
};

const Awards = () => (
    <ul className="awards">
        {AWARDS.map(({ title, times, reason }) => (
            <li key={title} className="award rpg-window">
                <Trophy size={72} aria-hidden="true" />
                <h3>{title}</h3>
                <p className="award-times">Won {times} times at Lowe's India</p>
                <p>{reason}</p>
            </li>
        ))}
    </ul>
);

const Recommendations = () => {
    const [showAwards, setShowAwards] = useState(false);

    return (
        <section className="section">
            <p className="section-subtitle">Achievements Unlocked</p>
            <div className="recognition-head">
                <h2 className="section-title">Recognition</h2>
                <div className="recognition-tabs" role="group" aria-label="Show">
                    <button type="button" aria-pressed={!showAwards} onClick={() => setShowAwards(false)}>Teammates ({TESTIMONIALS.length})</button>
                    <button type="button" aria-pressed={showAwards} onClick={() => setShowAwards(true)}>Awards ({AWARDS.reduce((sum, { times }) => sum + times, 0)})</button>
                </div>
            </div>

            {showAwards ? <Awards /> : <Teammates />}
        </section>
    );
};

export default Recommendations;
