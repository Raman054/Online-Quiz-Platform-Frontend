// ThemeContext.jsx - Manages dark/light theme state
import { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const ThemeContext = createContext();

// ThemeProvider component - wraps the app and provides theme state
function ThemeProvider({ children }) {
    // Initialize dark mode state
    // Check localStorage first, then system preference
    const [isDark, setIsDark] = useState(function () {
        // Check if we're in the browser
        if (typeof window !== 'undefined') {
            // Check if theme was saved before
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme) {
                if (savedTheme === 'dark') {
                    return true;
                } else {
                    return false;
                }
            }
            // Check system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            return prefersDark;
        }
        return false;
    });

    // Update the HTML class when theme changes
    useEffect(function () {
        const htmlElement = document.documentElement;

        if (isDark) {
            htmlElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            htmlElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    // Function to toggle between dark and light mode
    function toggleTheme() {
        setIsDark(!isDark);
    }

    // Create the value object
    const value = {
        isDark: isDark,
        toggleTheme: toggleTheme
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

// Custom hook to use the theme context
function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}

// Export the provider and hook
export { ThemeProvider, useTheme };
