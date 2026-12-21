import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Loader from './components/Loader/Loader';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Education from './components/Education/Education';
import Work from './components/Work/Work';
import Skills from './components/Skills/Skills';
import Certificates from './components/Certificates/Certificates';
import Projects from './components/Projects/Projects';
import Recommendations from './components/Recommendations/Recommendations';
import Contact from './components/Contact/Contact';
import CustomCursor from './components/CustomCursor/CustomCursor';
import KonamiCode from './components/KonamiCode/KonamiCode';
import Rooftop from './components/Rooftop/Rooftop';
import AskMe from './components/AskMe/AskMe';
import { getAnswer } from './components/AskMe/answers';
import GameMenu from './components/GameMenu/GameMenu';
import { SCREENS } from './components/GameMenu/screens';

const SECTIONS = {
  ask: AskMe,
  about: About,
  work: Work,
  projects: Projects,
  skills: Skills,
  education: Education,
  certificates: Certificates,
  recommendations: Recommendations,
  contact: Contact,
};

const HOME_TITLE = '► Devanshu Shekhar | Full Stack Developer';

const GREETING = {
  from: 'bot',
  text: "Hey! I'm DevBit, Devanshu's sidekick. Ask me about his work, projects or skills.",
};

const subscribeToHash = (onChange) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};
const readHash = () => window.location.hash.slice(1);

function App() {
  const [loading, setLoading] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [messages, setMessages] = useState([GREETING]);
  const hash = useSyncExternalStore(subscribeToHash, readHash);
  const Section = Object.hasOwn(SECTIONS, hash) ? SECTIONS[hash] : null;
  const panelRef = useRef(null);

  // Each screen starts at its top, with keyboard focus inside it
  useEffect(() => {
    if (loading) return;
    window.scrollTo(0, 0);
    if (!Section) return;
    // Touch screens skip the question box: focusing it would open the keyboard over the answer
    const questionBox = matchMedia('(pointer: fine)').matches && panelRef.current.querySelector('.ask-form input');
    (questionBox || panelRef.current).focus({ preventScroll: true });
  }, [hash, loading, Section]);

  const ask = (text) => {
    setMessages(prev => [...prev, { from: 'visitor', text }, { from: 'bot', text: getAnswer(text) }]);
    window.location.hash = 'ask';
  };

  // The tab names the current screen, and pauses the game while the visitor is in another tab
  const screen = SCREENS.find(({ id }) => id === hash)?.label;
  useEffect(() => {
    const showTitle = () => {
      if (document.hidden) document.title = '❚❚ Paused | Devanshu Shekhar';
      else document.title = screen ? `► ${screen} | Devanshu Shekhar` : HOME_TITLE;
    };
    showTitle();
    document.addEventListener('visibilitychange', showTitle);
    return () => document.removeEventListener('visibilitychange', showTitle);
  }, [screen]);

  return (
    <>
      <CustomCursor />
      <KonamiCode />
      <Rooftop />
      {loading ? (
        <Loader onStart={() => setLoading(false)} />
      ) : Section ? (
        <div className="game-screen">
          <GameMenu current={hash} />
          <main key={hash} className="game-panel" ref={panelRef} tabIndex={-1}>
            <Section messages={messages} ask={ask} />
          </main>
        </div>
      ) : (
        <main><Hero ask={ask} /></main>
      )}
    </>
  );
}

export default App;
