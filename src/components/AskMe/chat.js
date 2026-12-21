import { TOPICS, getAnswer } from './answers.js';

// Address of the Worker in /worker
export const CHAT_URL = 'https://portfolio-chat.devanshu269.workers.dev';

const DOWN = "Sorry, I'm down right now, so I can't answer that one. I'll be back in some time! You can still pick one of the questions below, or use the Contact screen.";
const TOO_FAST = 'You ask faster than I can fetch! Give me a minute, then try again.';

// Suggested questions have a ready answer. Everything else goes to the AI. `down` means the AI failed
// or is over its daily limit: the question box is then locked for a while.
export const askJacki = async (questions, url = CHAT_URL) => {
    const question = questions.at(-1);
    if (TOPICS.some((topic) => topic.question === question)) return { answer: getAnswer(question) };
    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ questions: questions.slice(-3) }),
            signal: AbortSignal.timeout(20000),
        });
        if (res.status === 429) return { answer: TOO_FAST };
        if (!res.ok) throw new Error(`chat ${res.status}`);
        return { answer: (await res.json()).answer };
    } catch {
        return { answer: getAnswer(question) ?? DOWN, down: true };
    }
};
