import { useEffect, useState } from "react";

export const useLocalStorage = <T>(
  keyName: string,
  defaultValue: T
): [T, (newValue: T) => void] => {
  const [storedValue, setStoredValue] = useState<T>(defaultValue);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const item = window.localStorage.getItem(keyName);
      if (item !== null) {
        setStoredValue(JSON.parse(item) as T);
      } else {
        window.localStorage.setItem(keyName, JSON.stringify(defaultValue));
        setStoredValue(defaultValue);
      }
    } catch {
      // Ignore storage errors (private mode, blocked storage, etc.)
    }
    // defaultValue is only used to seed missing keys; rerun when the key changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyName]);

  const setValue = (newValue: T) => {
    try {
      if (typeof window !== "undefined") {
        if (newValue === null || newValue === undefined) {
          window.localStorage.removeItem(keyName);
        } else {
          window.localStorage.setItem(keyName, JSON.stringify(newValue));
        }
      }
    } catch {
      // Ignore storage errors.
    }
    setStoredValue(newValue);
  };

  return [storedValue, setValue];
};
