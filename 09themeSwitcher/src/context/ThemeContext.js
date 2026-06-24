import { createContext, useContext } from "react";

//1. setting context
export const ThemeContext = createContext({
  themeMode: "light",
  darkMode: () => {},
  lightMode: () => {},
}); // created context with default values and methods

//2. wrapper
export const ThemeProvider = ThemeContext.Provider; // exporting context provider

//3. using values
export default function useTheme() {
  return useContext(ThemeContext);
} // exporting useContext to directly as custom hook (useTheme)
