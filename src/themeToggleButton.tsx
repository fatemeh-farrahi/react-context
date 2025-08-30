import { useTheme } from "./themeContext";
import { Theme } from "./types/theme";
export const  ThemeToggleButton=()=> {
const { theme, toggleTheme } = useTheme()
return (
<button className="button" onClick={toggleTheme} aria-pressed={theme === 'dark'}>
  {theme === 'light' ? '🌙 Switch to dark' : '☀️ Switch to light'}
</button>
)
}

export const ThemeSelect=()=> {
const { theme, setTheme } = useTheme()
return (
<select
className="button"
value={theme}
onChange={(e) => setTheme(e.target.value as Theme)}
aria-label="Select theme"
>
<option value="light">Light</option>
<option value="dark">Dark</option>
</select>
)
}