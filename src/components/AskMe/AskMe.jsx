import { useEffect, useRef } from 'react';
import AskForm from './AskForm';
import Dog from './Dog';
import { TOPICS } from './answers';

const AskMe = ({ messages, ask, down }) => {
    const logRef = useRef(null);
    const lastQuestionRef = useRef(null);

    const waiting = messages.at(-1).thinking;
    const lastQuestion = messages.findLastIndex(({ from }) => from === 'visitor');
    const unasked = TOPICS.filter(({ question }) => !messages.some(({ text }) => text === question));

    // Show the newest question at the top with its answer below it
    useEffect(() => {
        if (lastQuestionRef.current) logRef.current.scrollTop = lastQuestionRef.current.offsetTop;
    }, [messages]);

    return (
        <section className="ask-chat" aria-label="Ask about me">
            <header className="ask-header">
                <Dog className="ask-face" />
                <div>
                    <h2>Jacki</h2>
                    <p>AI sidekick. Ask me anything about Devanshu</p>
                </div>
            </header>

            <div className="ask-log" ref={logRef} tabIndex={0} role="log" aria-label="Conversation">
                {messages.map(({ from, text, thinking }, i) => (
                    <p key={i} ref={i === lastQuestion ? lastQuestionRef : undefined} className={`from-${from}`}>{thinking ? 'Jacki is sniffing for an answer...' : text}</p>
                ))}
            </div>

            <div className="ask-suggestions">
                {unasked.slice(0, 6).map(({ question }) => (
                    <button key={question} type="button" disabled={waiting} onClick={() => ask(question)}>{question}</button>
                ))}
            </div>
            {down && <p className="ask-down" role="status">Jacki is down. He'll be back in some time. The questions above still work.</p>}
            <AskForm ask={ask} waiting={waiting} down={down} />
        </section>
    );
};

export default AskMe;
