import { useState } from 'react';
import './AskMe.css';

const AskForm = ({ ask }) => {
    const [draft, setDraft] = useState('');

    const submit = (e) => {
        e.preventDefault();
        if (!draft.trim()) return;
        ask(draft.trim());
        setDraft('');
    };

    return (
        <form className="ask-form" onSubmit={submit}>
            <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a question..."
                aria-label="Your question"
                maxLength={300}
            />
            <button type="submit" className="btn">Ask</button>
        </form>
    );
};

export default AskForm;
