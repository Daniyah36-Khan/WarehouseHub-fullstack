import { useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { KEYS } from "../utils/storage";

export function useDarkMode() {
  const [dark, setDark] = useLocalStorage(KEYS.THEME, false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  return [dark, setDark];
}
