// Run with: node --test src/components/AskMe/answers.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS, getAnswer } from './answers.js';

test('every suggested question gets its own answer', () => {
    for (const { question, answer } of TOPICS) assert.equal(getAnswer(question), answer);
});

test('typed questions reach the right topic, and unknown ones are not guessed', () => {
    assert.match(getAnswer('Does he know Spring Boot?'), /Spring Boot/);
    assert.match(getAnswer('how many years of experience'), /Software Engineer/);
    assert.match(getAnswer('What is his salary?'), /won't make it up/);
});
