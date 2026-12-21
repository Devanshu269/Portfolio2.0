import { useEffect, useRef } from 'react';
import AskForm from './AskForm';
import DevBit from './DevBit';
import { TOPICS } from './answers';

const AskMe = ({ messages, ask }) => {
    const logRef = useRef(null);
    const lastQuestionRef = useRef(null);

    const lastQuestion = messages.findLastIndex(({ from }) => from === 'visitor');
    const unasked = TOPICS.filter(({ question }) => !messages.some(({ text }) => text === question));

    // Show the newest question at the top with its answer below it
    useEffect(() => {
        if (lastQuestionRef.current) logRef.current.scrollTop = lastQuestionRef.current.offsetTop;
    }, [messages]);

    return (
        <section className="ask-chat" aria-label="Ask about me">
            <header className="ask-header">
                <DevBit className="ask-face" />
                <div>
                    <h2>DevBit</h2>
                    <p>Ask me anything about Devanshu</p>
                </div>
            </header>

            <div className="ask-log" ref={logRef} tabIndex={0} role="log" aria-label="Conversation">
                {messages.map(({ from, text }, i) => (
                    <p key={i} ref={i === lastQuestion ? lastQuestionRef : undefined} className={`from-${from}`}>{text}</p>
                ))}
            </div>

            <div className="ask-suggestions">
                {unasked.slice(0, 3).map(({ question }) => (
                    <button key={question} type="button" onClick={() => ask(question)}>{question}</button>
                ))}
            </div>
            <AskForm ask={ask} />
        </section>
    );
};

export default AskMe;
