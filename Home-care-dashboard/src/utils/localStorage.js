export const setToLocalStorage = (key, token) => {
  if (!key || typeof window === "undefined") {
    return "";
  }
  localStorage.setItem(key, token);
};

export const removeFromLocalStorage = (key) => {
  if (!key || typeof window === "undefined") {
    return;
  }
  localStorage.removeItem(key);
};

export const getFromLocalStorage = (key) => {
  if (!key || typeof window === "undefined") {
    return "";
  }

  const value = localStorage.getItem(key);

  try {
    return JSON.parse(value);
  } catch (e) {
    return value;
  }
};
