// Run with: node --test src/components/AskMe/
import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS } from './answers.js';
import { askJacki } from './chat.js';

const URL = 'https://chat.test';

test('typed questions get the AI answer, with the last three questions sent', async (t) => {
    const mock = t.mock.method(globalThis, 'fetch', async () => Response.json({ answer: 'Woof' }));
    assert.deepEqual(await askJacki(['a', 'b', 'c', 'Tell me more'], URL), { answer: 'Woof' });
    assert.deepEqual(JSON.parse(mock.mock.calls[0].arguments[1].body), { questions: ['b', 'c', 'Tell me more'] });
});

test('suggested questions never call the AI', async (t) => {
    const mock = t.mock.method(globalThis, 'fetch', async () => Response.json({ answer: 'Woof' }));
    assert.deepEqual(await askJacki([TOPICS[0].question], URL), { answer: TOPICS[0].answer });
    assert.equal(mock.mock.callCount(), 0);
});

test('reports when the AI is down, and still answers what it can', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 503 }));
    const known = await askJacki(['Does he know Spring Boot?'], URL);
    assert.match(known.answer, /Spring Boot/);
    assert.equal(known.down, true);
    const unknown = await askJacki(['What is his salary?'], URL);
    assert.match(unknown.answer, /I'm down right now/);
    assert.equal(unknown.down, true);
});

test('asking too fast is not treated as down', async (t) => {
    t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 429 }));
    const { answer, down } = await askJacki(['Does he know Spring Boot?'], URL);
    assert.match(answer, /Give me a minute/);
    assert.equal(down, undefined);
});
