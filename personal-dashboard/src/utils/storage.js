export const loadState = (key, defaultValue) => {
  try {
    const serialized = localStorage.getItem(key);
    if (serialized === null) return defaultValue;
    return JSON.parse(serialized);
  } catch (e) {
    console.error('Failed to load state for', key, e);
    return defaultValue;
  }
};

export const saveState = (key, value) => {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
  } catch (e) {
    console.error('Failed to save state for', key, e);
  }
};
