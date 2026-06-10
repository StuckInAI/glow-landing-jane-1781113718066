import { useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const readValue = (): T => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (e: any) {
      console.warn(`Unable to read localStorage key ${key}:`, e.message);
      return initialValue;
    }
  };

  const [storedValue, setStoredValue] = useState<T>(() => readValue());

  const setValue = (value: T): void => {
    try {
      setStoredValue(value);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (e: any) {
      console.warn(`Unable to write localStorage key ${key}:`, e.message);
      setStoredValue(value);
    }
  };

  return [storedValue, setValue];
}
