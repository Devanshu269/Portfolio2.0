import { useEffect, useRef, useState } from 'react';
import PixelArt from '../PixelArt/PixelArt';
import { ATOM, CHECKLIST, COLOURS, CUBES, DATABASE, JS_BADGE, PHONE, SNAKE, TABLE, WEB_PAGE } from './cardArt';
import './Certificates.css';

// Import all PDFs
import cmdPdf from '../../assets/Certificates/CMD.pdf';
import oopPdf from '../../assets/Certificates/Certificate _ Become an Expert in Object Oriented Programming.pdf';
import webDevPdf from '../../assets/Certificates/Certificate _ Cracking down a Responsive Web-Page Design.pdf';
import dbmsPdf from '../../assets/Certificates/Certificate _ Design a Database Management System from Scratch.pdf';
import reactPdf from '../../assets/Certificates/Certificate _ React Bootcamp.pdf';
import sqlPdf from '../../assets/Certificates/SQL.pdf';
import softwareProcessPdf from '../../assets/Certificates/Software process.pdf';
import pythonPdf from '../../assets/Certificates/python3.pdf';

const ALL_CERTIFICATES = [
    { id: 9, title: "JavaScript", description: "About 300 hours of work, finished with an exam.", from: "freeCodeCamp", year: 2026, href: "https://www.freecodecamp.org/certification/n1k0zy/javascript-v9", art: JS_BADGE },
    { id: 10, title: "Responsive Web Design", description: "About 300 hours of HTML and CSS, finished with an exam.", from: "freeCodeCamp", year: 2026, href: "https://www.freecodecamp.org/certification/n1k0zy/responsive-web-design-v9", art: WEB_PAGE },
    { id: 1, title: "React Bootcamp", description: "Building modern, scalable single-page applications using React.", from: "Scaler", year: 2021, href: reactPdf, art: ATOM },
    { id: 3, title: "Web Page Masterclass", description: "Creating fluid, mobile-first web layouts utilizing HTML5 and CSS3.", from: "Scaler", year: 2021, href: webDevPdf, art: WEB_PAGE },
    { id: 7, title: "Crossplatform Mobile App Dev", description: "Workshop on building scalable cross-platform mobile applications.", from: "ATS Learning", year: 2019, href: cmdPdf, art: PHONE },
    { id: 4, title: "Database Management System", description: "Designing schemas, optimizing queries, and managing relational databases.", from: "Scaler", year: 2021, href: dbmsPdf, art: DATABASE },
    { id: 6, title: "SQL Server", description: "Beginner course on creating databases and writing queries.", from: "Coursera", year: 2020, href: sqlPdf, art: TABLE },
    { id: 5, title: "Python 3 Mastery", description: "Python 3 programming, covering algorithms and data structures.", from: "LearnCodeOnline", year: 2019, href: pythonPdf, art: SNAKE },
    { id: 2, title: "Object Oriented Programming", description: "OOP concepts, design patterns, and clean code principles.", from: "Scaler", year: 2021, href: oopPdf, art: CUBES },
    { id: 8, title: "Software Process", description: "Agile methodologies, software lifecycle models, and collaboration.", from: "Univ. of Alberta", year: 2020, href: softwareProcessPdf, art: CHECKLIST }
];

const Certificates = () => {
    const rowRef = useRef(null);
    const [view, setView] = useState({ first: 0, shown: 4 });
    const last = Math.min(view.first + view.shown, ALL_CERTIFICATES.length);

    // Reads what is in view, so swiping and the arrows stay in step
    const updateView = () => {
        const row = rowRef.current;
        const [a, b] = row.children;
        const step = b.offsetLeft - a.offsetLeft;
        setView({ first: Math.round(row.scrollLeft / step), shown: Math.max(1, Math.floor((row.clientWidth + 40) / step)) });
    };

    const move = (direction) => {
        const row = rowRef.current;
        row.scrollTo({ left: row.children[Math.min(Math.max(view.first + direction * view.shown, 0), ALL_CERTIFICATES.length - 1)].offsetLeft - row.children[0].offsetLeft });
    };

    useEffect(() => {
        updateView();
        window.addEventListener('resize', updateView);
        return () => window.removeEventListener('resize', updateView);
    }, []);

    return (
        <section className="section section-stage">
            <p className="section-subtitle">Qualifications</p>
            <div className="arcade-head">
                <h2 className="section-title">Certificates</h2>
                <div className="arcade-nav">
                    <button type="button" className="btn" aria-label="Previous certificates" disabled={view.first === 0} onClick={() => move(-1)}>◄</button>
                    <p aria-live="polite">{view.shown > 1 ? `${view.first + 1} to ${last}` : last} of {ALL_CERTIFICATES.length}</p>
                    <button type="button" className="btn" aria-label="More certificates" disabled={last === ALL_CERTIFICATES.length} onClick={() => move(1)}>►</button>
                </div>
            </div>

            <ul className="arcades" ref={rowRef} onScroll={updateView}>
                {ALL_CERTIFICATES.map(({ id, title, description, from, year, href, art }) => (
                    <li key={id}>
                        <a href={href} target="_blank" rel="noreferrer" className="arcade">
                            <h3 className="arcade-sign">{title}</h3>
                            <div className="arcade-screen">
                                <PixelArt rows={art} colours={COLOURS} className="arcade-art" />
                                <p>{description}</p>
                            </div>
                            <div className="arcade-controls" aria-hidden="true"><i /><i /><i /></div>
                            <div className="arcade-door">
                                <p>{from}, {year}</p>
                                <span className="arcade-open">Open ►</span>
                            </div>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Certificates;
