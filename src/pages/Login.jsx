// Login.jsx - Login page component
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';

function Login() {
    // Form state - stores email and password
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Error state for form validation
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    // Submission state
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Get auth functions from context
    const { login, demoLogin, error: authError, clearError } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Get the page to redirect to after login
    let redirectTo = '/dashboard';
    if (location.state && location.state.from && location.state.from.pathname) {
        redirectTo = location.state.from.pathname;
    }

    // Validate the form
    function validateForm() {
        let isValid = true;

        // Clear previous errors
        setEmailError('');
        setPasswordError('');

        // Validate email
        if (!email) {
            setEmailError('Email is required');
            isValid = false;
        } else if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
            setEmailError('Please enter a valid email');
            isValid = false;
        }

        // Validate password
        if (!password) {
            setPasswordError('Password is required');
            isValid = false;
        } else if (password.length < 6) {
            setPasswordError('Password must be at least 6 characters');
            isValid = false;
        }
z
        return isValid;
    }

    // Handle email input change
    function handleEmailChange(event) {
        setEmail(event.target.value);
        // Clear error when user starts typing
        if (emailError) {
            setEmailError('');
        }
        if (authError) {
            clearError();
        }
    }

    // Handle password input change
    function handlePasswordChange(event) {
        setPassword(event.target.value);
        // Clear error when user starts typing
        if (passwordError) {
            setPasswordError('');
        }
        if (authError) {
            clearError();
        }
    }

    // Handle form submission
    async function handleSubmit(event) {
        event.preventDefault();

        // Validate form
        if (!validateForm()) {
            return;
        }

        // Submit login request
        setIsSubmitting(true);
        const result = await login(email, password);
        setIsSubmitting(false);

        // Redirect on success
        if (result.success) {
            navigate(redirectTo, { replace: true });
        }
    }

    // Handle demo login
    function handleDemoLogin() {
        demoLogin();
        navigate('/dashboard', { replace: true });
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 flex items-center justify-center p-4">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl" />
            </div>

            <div className="relative w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-2xl">Q</span>
                        </div>
                        <span className="text-2xl font-bold text-white">
                            Quiz<span className="text-primary-400">Master</span>
                        </span>
                    </Link>
                </div>

                <Card className="p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                            Welcome Back!
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400">
                            Sign in to continue your learning journey
                        </p>
                    </div>

                    {/* Demo Login Button */}
                    <button
                        onClick={handleDemoLogin}
                        className="w-full flex items-center justify-center gap-2 p-3 mb-6 rounded-xl border-2 border-dashed border-primary-300 dark:border-primary-700 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                    >
                        <Sparkles className="w-5 h-5" />
                        <span className="font-medium">Try Demo Account</span>
                    </button>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200 dark:border-slate-700" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white dark:bg-slate-800 text-slate-500">
                                or sign in with email
                            </span>
                        </div>
                    </div>

                    {/* Auth Error */}
                    {authError && (
                        <div className="mb-6 p-4 rounded-xl bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 text-danger-600 dark:text-danger-400 text-sm">
                            {authError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <Input
                            label="Email Address"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={handleEmailChange}
                            error={emailError}
                            leftIcon={<Mail className="w-5 h-5" />}
                            required
                        />

                        <Input
                            label="Password"
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={handlePasswordChange}
                            error={passwordError}
                            leftIcon={<Lock className="w-5 h-5" />}
                            required
                        />

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                                />
                                <span className="text-slate-600 dark:text-slate-400">Remember me</span>
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-primary-600 dark:text-primary-400 hover:underline"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            fullWidth
                            size="lg"
                            isLoading={isSubmitting}
                            leftIcon={<LogIn className="w-5 h-5" />}
                        >
                            Sign In
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-slate-600 dark:text-slate-400">
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            className="text-primary-600 dark:text-primary-400 font-medium hover:underline"
                        >
                            Sign up for free
                        </Link>
                    </p>
                </Card>
            </div>
        </div>
    );
}

export default Login;
