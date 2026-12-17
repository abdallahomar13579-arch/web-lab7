import { useCallback, useEffect, useState } from "react";

function readStorageValue(key, initialValue) {
  if (typeof window === "undefined") {
    return typeof initialValue === "function" ? initialValue() : initialValue;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return typeof initialValue === "function" ? initialValue() : initialValue;
    }
    return JSON.parse(raw);
  } catch {
    return typeof initialValue === "function" ? initialValue() : initialValue;
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorageValue(key, initialValue));

  useEffect(() => {
    setValue(readStorageValue(key, initialValue));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setStoredValue = useCallback(
    (nextValue) => {
      setValue((prev) => {
        const resolved =
          typeof nextValue === "function" ? nextValue(prev) : nextValue;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // Ignore storage quota or private-mode errors
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, setStoredValue];
}