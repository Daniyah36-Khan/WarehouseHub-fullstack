import { useState, useEffect, useCallback } from "react";
import { getItem, setItem } from "../utils/storage";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => getItem(key, initialValue));

  useEffect(() => {
    setItem(key, value);
  }, [key, value]);

  const update = useCallback((updater) => {
    setValue((prev) =>
      typeof updater === "function" ? updater(prev) : updater
    );
  }, []);

  return [value, update];
}
