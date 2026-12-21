-- Questions Jacki could not answer. Only the text and the day: nothing about who asked.
CREATE TABLE IF NOT EXISTS unanswered (
    question TEXT NOT NULL,
    asked_on TEXT NOT NULL DEFAULT (date('now'))
);
