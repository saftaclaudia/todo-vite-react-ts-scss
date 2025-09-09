import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const fromLs = localStorage.getItem(key);
      return fromLs ? (JSON.parse(fromLs) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write wrrors
    }
  }, [key, value]);

  return [value, setValue] as const;
}
