import { ThemeProvider } from "./themeContext";
import { JSX } from "react/jsx-runtime";
import { ThemeToggleButton } from "./themeToggleButton";
import { ThemeSelect } from "./themeToggleButton";
import "./theme.css";
export default function ThemeContextPreview(): JSX.Element {

return (
<ThemeProvider>
{/* inject demo styles for the preview */}



<main className="app">
<h1>ThemeContext — TypeScript + React (demo)</h1>


<section className="card">
<h2>Current theme</h2>
<p>
This demo uses a <code>ThemeProvider</code> and a <code>useTheme()</code> hook. Theme is persisted to
localStorage and applied on the <code>&lt;html&gt;</code> element via <code>data-theme</code>.
</p>


<div className="controls">
<ThemeToggleButton />
<ThemeSelect />
</div>
</section>


<section style={{ marginTop: 16 }}>
<p>
Use the toggle or the select to change theme. Open devtools → Application → Local Storage to see the
stored value.
</p>
</section>
</main>
</ThemeProvider>
)
}