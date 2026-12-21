// Small things remembered between visits. Some browsers block storage: then nothing is remembered.
export const readSaved = (key) => {
  try { return localStorage.getItem(key); } catch { return null; }
};

export const save = (key, value) => {
  try { localStorage.setItem(key, value); } catch { /* storage is blocked */ }
};
