import React,{useContext,useEffect,useMemo,useState,createContext} from "react";
import { Theme } from "./types/theme";

interface ThemeContextType {
theme:Theme,
setTheme:(t:Theme)=>void,
toggleTheme:()=>void
}
 const ThemeContext=createContext<ThemeContextType | undefined>(undefined);
 export const ThemeProvider:React.FC<{children:React.ReactNode}>=({children})=>{
    const [theme, setTheme] = useState<Theme>(() => {
try {
const stored = localStorage.getItem('theme') as Theme | null
if (stored === 'light' || stored === 'dark') return stored
if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
return 'dark'
}
} catch (e) {
// ignore storage access errors (e.g. SSR or blocked storage)
}
return 'light'
});
    useEffect(()=>{
        try {
            document.documentElement.setAttribute('data-theme',theme);
            localStorage.setItem('theme',theme);
        } catch (error) {
            
        }
    },[theme]);

    const toggleTheme=()=>{
        setTheme((t)=>(t=='light'?'dark':'light'));
    
    }

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
 }
 export const useTheme=()=> {
const ctx = useContext(ThemeContext)
if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
return ctx
}
