// src/utils/sessionStorage.js //

// Functions to load/save state from/to sessionStorage

//Load from sessionStorage or fallback value
export const loadFromSessionStorage = (key, fallback) => {
  try {
    const data = sessionStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.error(`Error loading ${key} from sessionStorage:`, err);
    return fallback;
  }
};

//Save to sessionStorage
export const saveToSessionStorage = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error saving ${key} to sessionStorage:`, err);
  }
};
