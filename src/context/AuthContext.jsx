// AuthContext.jsx - Manages user authentication state
import { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const AuthContext = createContext();

// Demo mode flag - set to true when no backend is available
const DEMO_MODE = true;

// AuthProvider component - wraps the app and provides auth state
function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Check for existing token when component mounts
    useEffect(function () {
        if (token) {
            // In demo mode, restore user from localStorage
            if (DEMO_MODE || token === 'demo-token') {
                restoreDemoUser();
            } else {
                fetchUser();
            }
        } else {
            setLoading(false);
        }
    }, [token]);

    // Function to restore demo user from localStorage
    function restoreDemoUser() {
        const savedUser = localStorage.getItem('demo-user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        } else {
            // Create default demo user
            const demoUser = createDemoUser('Demo User', 'demo@quizmaster.com');
            localStorage.setItem('demo-user', JSON.stringify(demoUser));
            setUser(demoUser);
        }
        setLoading(false);
    }

    // Function to create a demo user object
    function createDemoUser(name, email) {
        const newUser = {
            id: 'demo-user-' + Date.now(),
            name: name,
            email: email,
            avatar: null,
            stats: {
                quizzesCompleted: 0,
                totalScore: 0,
                averageScore: 0,
                rank: 0
            }
        };
        return newUser;
    }

    // Function to fetch user from API (when backend is available)
    async function fetchUser() {
        try {
            setLoading(true);
            // In a real app, this would call the API
            // const response = await api.get('/auth/me');
            // setUser(response.data.user);

            // For now, just log out if not in demo mode
            console.warn('Backend not available, using demo mode');
            logout();
        } catch (err) {
            console.error('Failed to fetch user:', err);
            logout();
        } finally {
            setLoading(false);
        }
    }

    // Function to log in a user
    async function login(email, password) {
        try {
            setLoading(true);
            setError(null);

            if (DEMO_MODE) {
                // Simulate login delay
                await new Promise(function (resolve) {
                    setTimeout(resolve, 500);
                });

                // Simple validation
                if (!email || !password) {
                    throw new Error('Email and password are required');
                }

                // Create demo user and save to localStorage
                const demoUser = createDemoUser('Quiz User', email);
                localStorage.setItem('token', 'demo-token');
                localStorage.setItem('demo-user', JSON.stringify(demoUser));
                setToken('demo-token');
                setUser(demoUser);
                return { success: true };
            }

            // Real API call would go here
            return { success: true };
        } catch (err) {
            const message = err.message || 'Login failed. Please try again.';
            setError(message);
            return { success: false, error: message };
        } finally {
            setLoading(false);
        }
    }

    // Function to sign up a new user
    async function signup(name, email, password) {
        try {
            setLoading(true);
            setError(null);

            if (DEMO_MODE) {
                // Simulate signup delay
                await new Promise(function (resolve) {
                    setTimeout(resolve, 500);
                });

                // Simple validation
                if (!name || !email || !password) {
                    throw new Error('All fields are required');
                }

                // Create demo user and save to localStorage
                const demoUser = createDemoUser(name, email);
                localStorage.setItem('token', 'demo-token');
                localStorage.setItem('demo-user', JSON.stringify(demoUser));
                setToken('demo-token');
                setUser(demoUser);
                return { success: true };
            }

            // Real API call would go here
            return { success: true };
        } catch (err) {
            const message = err.message || 'Signup failed. Please try again.';
            setError(message);
            return { success: false, error: message };
        } finally {
            setLoading(false);
        }
    }

    // Function to log out the user
    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('demo-user');
        setToken(null);
        setUser(null);
        setError(null);
    }

    // Function to clear error message
    function clearError() {
        setError(null);
    }

    // Demo login for quick testing
    function demoLogin() {
        const demoUser = createDemoUser('Demo User', 'demo@quizmaster.com');
        localStorage.setItem('token', 'demo-token');
        localStorage.setItem('demo-user', JSON.stringify(demoUser));
        setToken('demo-token');
        setUser(demoUser);
        setLoading(false);
    }

    // Check if user is authenticated
    let isAuthenticated = false;
    if (user) {
        isAuthenticated = true;
    }

    // Create the value object to pass to provider
    const value = {
        user: user,
        token: token,
        loading: loading,
        error: error,
        isAuthenticated: isAuthenticated,
        login: login,
        signup: signup,
        logout: logout,
        clearError: clearError,
        demoLogin: demoLogin
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook to use the auth context
function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

// Export the provider and hook
export { AuthProvider, useAuth };
