// Run with: node --test worker/index.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './index.js';

const SITE = 'https://devanshu269.github.io';
const setup = ({ answer = 'He knows React.', allowed = true, fail } = {}) => {
    const calls = [];
    const sqlite = new DatabaseSync(':memory:');
    sqlite.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
    return {
        calls,
        sqlite,
        saved: () => sqlite.prepare('SELECT question FROM unanswered').all().map(({ question }) => question),
        DB: {
            prepare: (sql) => ({ sql, values: [], bind(...values) { return { ...this, values }; }, run() { return sqlite.prepare(sql).run(...this.values); } }),
            batch: async (statements) => statements.map(({ sql, values }) => sqlite.prepare(sql).run(...values)),
        },
        LIMITER: { limit: async () => ({ success: allowed }) },
        COUNT_LIMITER: { limit: async () => ({ success: allowed }) },
        counts: () => sqlite.prepare('SELECT name, total FROM counts ORDER BY name').all().map(({ name, total }) => [name, total]),
        AI: { run: async (...args) => { calls.push(args); if (fail) throw new Error('daily limit'); return { choices: [{ message: { content: answer } }] }; } },
    };
};
const send = async (env, body, origin = SITE, path = '') => {
    const pending = [];
    const res = await worker.fetch(new Request(`https://chat.test/${path}`, {
        method: 'POST', headers: { Origin: origin }, body: typeof body === 'string' ? body : JSON.stringify(body),
    }), env, { waitUntil: (promise) => pending.push(promise) });
    await Promise.all(pending);
    return res;
};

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

test('saves only the newest question, and only when Jacki does not know', async () => {
    const env = setup({ answer: 'UNKNOWN' });
    env.sqlite.exec("INSERT INTO unanswered VALUES ('old', date('now', '-91 days')), ('recent', date('now', '-89 days'))");
    await send(env, { questions: ['Where does he work?', "What's his salary? '); --"] });
    assert.deepEqual(env.saved(), ['recent', "What's his salary? '); --"]);

    for (const answer of ['He knows React.', 'OFF_TOPIC']) {
        const other = setup({ answer });
        await send(other, { questions: ['hi'] });
        assert.deepEqual(other.saved(), []);
    }
});

test('still answers when saving fails', async () => {
    const res = await send({ ...setup({ answer: 'UNKNOWN' }), DB: undefined }, { questions: ['Salary?'] });
    assert.equal(res.status, 200);
});

test('counts known names per day, without asking the AI', async () => {
    const env = setup();
    for (const name of ['resume', 'projects', 'resume']) assert.equal((await send(env, name, SITE, 'count')).status, 204);
    assert.equal((await send(env, 'made-up', SITE, 'count')).status, 400);
    assert.equal((await send(env, 'resume', 'https://other.test', 'count')).status, 403);
    assert.equal((await send({ ...env, COUNT_LIMITER: { limit: async () => ({ success: false }) } }, 'resume', SITE, 'count')).status, 429);
    assert.deepEqual(env.counts(), [['projects', 1], ['resume', 2]]);
    assert.equal(env.calls.length, 0);
});
