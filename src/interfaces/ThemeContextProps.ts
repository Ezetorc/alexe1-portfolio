import { Theme } from "../types/Theme";

export default interface ThemeContextProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
