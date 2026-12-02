 "use client"
import { createContext,
    useContext,
    useState, 
    useEffect, 
    type ReactNode
 } from "react";

 type Theme = "light" | "dark"

 interface ThemeContextType{
    theme: Theme;
    toggleTheme: ()=> void;
 }

 const ThemeContext =
 createContext<ThemeContextType | undefined>(
    undefined
)

export function ThemeProvider({
    children
}:{
    children: ReactNode
}) {
    const [theme, setTheme] = useState<Theme>("light")
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme")
        if (savedTheme === "light" ||
            savedTheme === "dark"
        )
        setTheme(savedTheme)
        setIsLoaded(true)
    }, [])

    useEffect(() => {
        if (!isLoaded) return
        document
        .documentElement
        .classList
        .toggle(
            "dark",
            theme === "dark"
        )
        localStorage.setItem("theme", theme)
    }, [theme, isLoaded])

    const toggleTheme = () => {
        setTheme((prev) => 
            prev === "light" ?
        "dark": "light"
    )
}
return (
    <ThemeContext.Provider 
    value={{
        theme, toggleTheme
    }}>
        {children}
    </ThemeContext.Provider>
)
}

export function useTheme() {
    const context = useContext(ThemeContext)

    if(context === undefined) {
        throw new Error("useTheme must be used within ThemeProvider")
    }
    return context
}