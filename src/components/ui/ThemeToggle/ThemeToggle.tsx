import { useState, useEffect } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import classes from "./ThemeToggle.module.css";

type Theme = "light" | "dark";

export const ThemeToggle = () => {
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem("app-theme") as Theme | null;
        if(savedTheme === "light" || savedTheme === "dark"){
            return savedTheme;
        }
    
        const systemPrefersDark = window.matchMedia("(prefers-colors-scheme: dark)").matches;
        return systemPrefersDark ? "dark" : "light";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("app-theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    };

    return (
        <button
        type="button"
        className={classes.toggle_button}
        onClick={toggleTheme}
        aria-label={`Alternar paraa modo ${theme === "light" ? "escuro" : "claro"}`}
        title={`Alternar para modo ${theme === "light" ? "escuro" : "claro"}`}>
        {theme === "light" ? (
            <FiMoon className={classes.icon} />
        ) : (
            <FiSun className={classes.icon} />
        )}
        </button>
    );
};

export default ThemeToggle;