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
    assert.match(getAnswer('Which certifications has he got?'), /freeCodeCamp/);
    assert.match(getAnswer('What projects has he built?'), /Job Juggler/);
    assert.match(getAnswer('I want to hire him'), /Email him/);
    assert.match(getAnswer('When is he available?'), /60 days/);
    assert.match(getAnswer('Would he relocate?'), /can relocate/);
    assert.equal(getAnswer('What is his salary?'), undefined);
});
