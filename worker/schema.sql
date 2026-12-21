-- Questions Jacki could not answer. Only the text and the day: nothing about who asked.
CREATE TABLE IF NOT EXISTS unanswered (
    question TEXT NOT NULL,
    asked_on TEXT NOT NULL DEFAULT (date('now'))
);

-- How often each screen and the resume are opened per day. Nothing about who opened them.
CREATE TABLE IF NOT EXISTS counts (
    day TEXT NOT NULL,
    name TEXT NOT NULL,
    total INTEGER NOT NULL,
    PRIMARY KEY (day, name)
);
