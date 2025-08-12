export function useLocalStorageUtils() {
  const getItem = (key: string) => {
    return localStorage.getItem(key);
  };

  const removeItem = (key: string) => {
    localStorage.removeItem(key);
  };

  const setItem = (key: string, value: string) => {
    localStorage.setItem(key, value);
  };

  return {
    getItem,
    removeItem,
    setItem
  };
}
