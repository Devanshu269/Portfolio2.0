import { CHAT_URL } from './components/AskMe/chat';

// Adds one to today's count of a screen or the resume. Not while developing.
export const count = (name) => {
  if (import.meta.env.PROD) navigator.sendBeacon?.(`${CHAT_URL}/count`, name);
};
