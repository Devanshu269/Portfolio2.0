// Run with: node --test worker/index.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.js';

const SITE = 'https://devanshu269.github.io';
const setup = ({ answer = 'He knows React.', allowed = true, fail } = {}) => {
    const calls = [];
    return {
        calls,
        LIMITER: { limit: async () => ({ success: allowed }) },
        AI: { run: async (...args) => { calls.push(args); if (fail) throw new Error('daily limit'); return { choices: [{ message: { content: answer } }] }; } },
    };
};
const send = (env, body, origin = SITE) => worker.fetch(new Request('https://chat.test', {
    method: 'POST', headers: { Origin: origin }, body: typeof body === 'string' ? body : JSON.stringify(body),
}), env);

test('answers the newest question', async () => {
    const env = setup();
    const res = await send(env, { questions: ['Where does he work?', 'What does he use there?'] });
    assert.deepEqual(await res.json(), { answer: 'He knows React.' });
    assert.match(env.calls[0][1].messages[1].content, /Answer this one:\nWhat does he use there\?$/);
});

test('markers become fixed replies', async () => {
    assert.match((await (await send(setup({ answer: 'OFF_TOPIC' }), { questions: ['2+2?'] })).json()).answer, /only know about Devanshu/);
    assert.match((await (await send(setup({ answer: 'UNKNOWN.' }), { questions: ['Salary?'] })).json()).answer, /won't make it up/);
});

test('blocks other sites, bad input and floods before calling the AI', async () => {
    const env = setup();
    assert.equal((await send(env, { questions: ['hi'] }, 'https://other.test')).status, 403);
    for (const bad of ['not json', {}, { questions: [] }, { questions: [' '] }, { questions: ['x'.repeat(301)] }, { questions: [{}] }, { questions: ['a', 'b', 'c', 'd'] }]) {
        assert.equal((await send(env, bad)).status, 400);
    }
    const flooded = setup({ allowed: false });
    assert.equal((await send(flooded, { questions: ['hi'] })).status, 429);
    assert.equal(env.calls.length + flooded.calls.length, 0);
});

test('AI failures and empty answers return 503, so the site can fall back', async () => {
    assert.equal((await send(setup({ fail: true }), { questions: ['hi'] })).status, 503);
    assert.equal((await send(setup({ answer: '' }), { questions: ['hi'] })).status, 503);
});
