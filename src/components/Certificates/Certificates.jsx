import { Code, Database, Layout, Smartphone, Server, Settings } from 'lucide-react';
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
    { id: 1, title: "React Bootcamp", pdf: reactPdf, icon: <Code size={40} /> },
    { id: 3, title: "Responsive Web Design", pdf: webDevPdf, icon: <Layout size={40} /> },
    { id: 7, title: "Crossplatform Mobile App Dev", pdf: cmdPdf, icon: <Smartphone size={40} /> },
    { id: 4, title: "Database Management System", pdf: dbmsPdf, icon: <Database size={40} /> },
    { id: 6, title: "Advanced SQL", pdf: sqlPdf, icon: <Database size={40} /> },
    { id: 5, title: "Python 3 Mastery", pdf: pythonPdf, icon: <Code size={40} /> },
    { id: 2, title: "Object Oriented Programming", pdf: oopPdf, icon: <Server size={40} /> },
    { id: 8, title: "Software Process", pdf: softwareProcessPdf, icon: <Settings size={40} /> }
];

const Certificates = () => (
    <section className="section">
        <p className="section-subtitle">Qualifications</p>
        <h2 className="section-title">Certifications & Achievements</h2>

        <ul className="shelf">
            {ALL_CERTIFICATES.map(({ id, title, pdf, icon }) => (
                <li key={id}>
                    <a href={pdf} target="_blank" rel="noreferrer" className="cartridge">
                        <span className="cartridge-art">{icon}</span>
                        <h3>{title}</h3>
                        <span className="cartridge-open">Open ►</span>
                    </a>
                </li>
            ))}
        </ul>
    </section>
);

export default Certificates;
