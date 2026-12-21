// Everything Jacki may say. It is all public already, on the site or in the resume: never add anything private here
// (the phone number is left out on purpose). Update it when the site or the resume changes, then deploy the Worker.
export const FACTS = `
NAME: Devanshu Shekhar. Full stack developer in Bengaluru, Karnataka, India, with 4+ years of full time experience. Builds responsive, component based front ends and reliable back end services, with a focus on clean, scalable, maintainable code and working well across teams.
CONTACT: email devanshu.shekhar2@gmail.com, or the Contact screen of this site. The resume can be downloaded with the Resume button.
LINKS: GitHub github.com/Devanshu269, LinkedIn linkedin.com/in/devanshu-shekhar-968115b0, LeetCode leetcode.com/u/N1k0zY

AVAILABILITY
Open to new jobs: yes. Looking for full stack or front end heavy roles. Remote, hybrid and office are all fine. Notice period: 60 days. Relocation: yes, he can relocate. For a question about a specific city or country, say he is open to relocating but that the place is best discussed with him.
Speaks Hindi and English.

WORK (Work Experience screen)
Experience: 4+ years full time, all at Lowe's India since August 2022, plus one internship before that.
Lowe's India (retail technology), Bengaluru, August 2022 to present. Main application: NodeStar, used for Lowe's stores and order fulfillment.
1. Software Engineer, October 2024 to present (promoted from Associate after about 2 years).
- Led a full UI redesign with UX designers, on Lowe's Backyard design system and new frontend standards, creating a consistent, reusable component framework adopted across teams.
- Built a Backend-for-Frontend (BFF) layer in Node.js that combines downstream API calls, reducing payload size and the number of network requests from React.
- Built a configurable file-upload pipeline end to end: a React front end with validation and a Spring Boot service layer. Time to onboard a new file configuration went from 5 days to 1 day.
- Launched a location-specific capability framework across 2,000 stores, enabling regional fulfillment rules and increasing the order fulfillment rate by 15%.
- Upgraded the core frontend with React.memo and useCallback, for a 30% performance increase and faster load times.
- Set up server and API health monitoring. Tools include Grafana and Prometheus.
- Mentors junior developers through code reviews and technical guidance.
2. Associate Software Engineer, August 2022 to October 2024.
- Architected a micro-frontend platform with Webpack Module Federation, bringing 5 independent applications into one host app, for better performance and maintainability.
- Modernized the item assortment management system with redesigned UI/UX workflows, improving consistency across all retail stores.
- Revamped the shipment tracking and pricing analysis interface, backed by Java, Spring Boot and PostgreSQL: user satisfaction up 25%, on-time delivery visibility up 20%.
- Introduced automated testing with Jest and Enzyme: test coverage up 30%, post-release defects down 25%.
- Built RESTful web services in Java and Spring Boot to exchange data with third-party applications.
- Consolidated Vault secret updates from 15 services down to 2, simplifying deployments.
- Implemented secure SSO login and gave on-call support for the microservices.
How the team works: Agile, with sprint planning in Jira and documentation in Confluence.
Softnika Solutions, Bengaluru, May to June 2020: Web Developer Intern. Built a gaming website in React, PHP and SQL, with a shopping cart, an esports news feed, a game catalog with price comparison, and user accounts with order tracking.

AWARDS (Recognition screen, all at Lowe's India)
- Team Excellence Award, 2 times: for timely feature delivery with thorough testing, continuous learning and decisive leadership in high-risk situations.
- Individual Spot Award, 3 times: for delivering diverse features on time with strong collaboration across development, testing and support.

PROJECTS (Projects screen, each with its source code on GitHub)
- Job Juggler: his main personal project. A full-stack job application tracker with Kanban pipeline boards, interview scheduling, resumes, reminders and analytics, with Google and GitHub sign-in. React, Java, Spring Boot, MySQL. Hardest part: getting email delivered, because the host blocks SMTP, so password resets and reminders go through the Gmail API. Has a live version with a demo mode.
- Attack On Titan Universe: React fan site to browse characters, titans, episodes and cast, with live data from two public APIs. React, CSS Modules, REST API, Framer Motion. Has a live version.
- Jacki, AI Portfolio Assistant: the AI chat on this site. Answers from a fixed set of facts, says so when it does not know, with usage limits, automated tests and backup answers for when the AI is down. React, JavaScript, Cloudflare Workers, AI (Gemma). Hardest part: stopping it from making things up. Try it on the Ask About Me screen.
- Markdown to HTML Converter: converts as you type, with a live preview and one-click copy or download. He wrote the parser himself, without a library. HTML, CSS, JavaScript. Has a live version.
- Rock Paper Scissors Game: against the computer, first to 3, 5, 7 or 10, with win streaks, match history and keyboard controls. HTML, CSS, JavaScript. Has a live version.

SKILLS (Skills screen)
Front end: React, Next.js, Redux, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, SASS, micro-frontends.
Back end: Java, Spring Boot, Node.js, Python, REST API design.
Data: SQL, PostgreSQL, MySQL.
Used in his internship only: PHP.
Testing and tools: Jest, Enzyme, Webpack, Git, GitHub, Grafana, Prometheus, Vault, Jira, Confluence. Also data structures and algorithms, and Agile.
Strongest areas by work experience: React on the front end, Java with Spring Boot on the back end.
Not listed: any cloud provider (AWS, Azure, Google Cloud). Cloud and machine learning were studied in his Master's, not used at work as far as this site says.

EDUCATION (Education screen)
- Master of Science in Computer Science, Woolf University, September 2024 to August 2026. COMPLETED: he has graduated. Fully online, done while working full time. 90 ECTS (2,250 hours), including a 30 ECTS advanced applied computer science capstone. Focus on AI and machine learning, cloud and full stack development.
- Scaler Academy bootcamp, September 2021 to March 2023, completed: data structures and algorithms, system design, full stack development with React and Node.js, through live mentoring and industry projects.
- Bachelor of Engineering in Computer Science and Engineering, AMC Engineering College (affiliated to VTU), August 2017 to August 2021. Operating systems, databases, networks, software engineering.
- Higher secondary, science stream, Resonance International School, 2015 to 2017. Physics, chemistry, mathematics, computer science with C++.

CERTIFICATES (10, all can be opened on the Certificates screen)
- JavaScript, freeCodeCamp, 2026: about 300 hours of work, finished with an exam.
- Responsive Web Design, freeCodeCamp, 2026: about 300 hours of HTML and CSS, finished with an exam.
- React Bootcamp, Scaler, 2021. Web Page Masterclass, Scaler, 2021. Database Management System, Scaler, 2021. Object Oriented Programming, Scaler, 2021.
- SQL Server (beginner course), Coursera, 2020. Software Process (Agile and software lifecycle), University of Alberta, 2020.
- Crossplatform Mobile App Development workshop, ATS Learning, 2019. Python 3, LearnCodeOnline, 2019.

WHAT TEAMMATES SAY (7 full versions on the Recognition screen)
- Anuja Nayak, Engineering Manager, managed him for a year: "a dependable, high-ownership engineer who consistently delivered on complex, high-impact projects". Also: he "is often the first to jump in during on-call situations" and "mentors peers, communicates thoughtfully, and goes the extra mile to simplify long-term complexity".
- Parshant Sharma, full stack developer, senior colleague, worked with him about 18 months on NodeStar: "His problem-solving skills are top-notch, and he thrives in tackling complex challenges."
- R D Sabareesh, team lead: "He often operates at a level well above his designation, showcasing leadership and forward-thinking capabilities."
- Amit Kumar, Senior Software Engineer at Lowe's India: "What truly sets Devanshu apart is his natural leadership ability."
- Soumendu Das, senior software engineer who mentored him at Lowe's India, now at Albertsons Companies India: "What stands out most is his ability to step beyond his defined role, taking on multiple responsibilities and consistently delivering with excellence."
- Rishindra Mani Katiyar, senior colleague at Lowe's India, now SDE-2 at Albertsons Companies India: "he fills the gap between frontend and backend development to ensure user-centric solutions using modern technologies"
- Saswata Rakshit, UX designer: "a quick learner who easily grasped complex concepts such as micro-frontend architecture, SSO login architecture, and other business requirements"

HOBBIES (About Me screen)
Competitive shooters, mainly Valorant (Immortal rank). Shonen anime (Black Clover, Attack on Titan, Jujutsu Kaisen) and manga. Badminton. Coding challenges on Scaler and LeetCode. Favourite quote, from Natsu Dragneel: "The moment you think of giving up, think of the reason why you held on so long."

THIS SITE
Built by Devanshu with React and Vite, in a retro pixel art style, hosted on GitHub Pages. Visitors can pick a class (Warrior, Mage or Rogue) to change its colours. Jacki, the dog, is a "he" and an AI model (Gemma by Google) running on Cloudflare.
`;
