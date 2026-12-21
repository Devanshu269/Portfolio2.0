import { useState } from 'react';
import './AskMe.css';

const AskForm = ({ ask, waiting, down }) => {
    const [draft, setDraft] = useState('');

    const submit = (e) => {
        e.preventDefault();
        if (waiting || down || !draft.trim()) return;
        ask(draft.trim());
        setDraft('');
    };

    return (
        <form className="ask-form" onSubmit={submit}>
            <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={down ? 'Jacki is down' : 'Type a question...'}
                disabled={down}
                aria-label="Your question"
                maxLength={300}
            />
            <button type="submit" className="btn" disabled={waiting || down}>Ask</button>
            <p className="ask-note">Unanswered questions are kept for 90 days.</p>
        </form>
    );
};

export default AskForm;
