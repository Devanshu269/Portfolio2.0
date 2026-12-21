// shortcut: keyword matching only understands these topics, replace getAnswer when the AI is connected
export const TOPICS = [
    { match: /\b(contact|hire|hiring|email|reach|available|availability|resume|cv)\b/i, question: 'How can I contact him?', answer: "Email him at devanshu.shekhar2@gmail.com or use the Contact screen. His resume is in the menu." },
    { match: /\b(stud(y|ied)|education|degree|college|university|masters?|school|certificates?|certifications?)\b/i, question: 'Where did he study?', answer: "A Master's in Computer Science at Woolf University (2024 to 2026), after the Scaler bootcamp and a computer science degree at AMC Engineering College. He also has 10 certificates you can open." },
    { match: /\b(teammates?|team|colleagues?|manager|recommend\w*|people|recognition)\b/i, question: 'What do teammates say?', answer: 'His manager Anuja Nayak called him "a dependable, high-ownership engineer who consistently delivered on complex, high-impact projects". There are 7 of these on the Recognition screen.' },
    { match: /\b(fun|hobb(y|ies)|gam(e|es|ing|er)|anime|valorant|badminton|free time)\b/i, question: 'What does he do for fun?', answer: "Ranked Valorant, badminton and shōnen anime. Black Clover, Attack on Titan and Jujutsu Kaisen are on his list." },
    { match: /\b(projects?|built|side quests?|juggler|apps?)\b/i, question: 'What has he built?', answer: "Start with Job Juggler, a full-stack job application tracker with Kanban boards, interview scheduling and analytics. It uses React, Java, Spring and SQL, and there's a live version on the Projects screen." },
    { match: /\b(skills?|stack|tech\w*|languages?|know|react|redux|java|javascript|typescript|spring|node|python|sql|front.?end|back.?end)\b/i, question: "What's his tech stack?", answer: "React, Redux and TypeScript on the front end. Java, Spring Boot, Node.js and Python on the back end, with PostgreSQL and MySQL for data." },
    { match: /\b(work\w*|jobs?|lowe'?s|role|company|experience|career|years?)\b/i, question: "What does he do at Lowe's?", answer: "He's a Software Engineer, promoted from Associate in October 2024. He works as a full stack developer on solutions for retail customers, taking part in UI/UX design and backend design, and mentors junior developers." },
];

const UNKNOWN = "I don't know that one, and I won't make it up. You can ask Devanshu directly at devanshu.shekhar2@gmail.com.";

export const getAnswer = (text) => TOPICS.find(({ match }) => match.test(text))?.answer ?? UNKNOWN;
