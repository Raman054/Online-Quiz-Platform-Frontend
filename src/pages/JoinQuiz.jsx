// JoinQuiz.jsx - Join a custom quiz page
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, User, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCustomQuiz } from '../context/CustomQuizContext';

function JoinQuiz() {
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const { getQuizByCode, setGuestName } = useCustomQuiz();

    // Form state
    const [code, setCode] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Handle code input change
    function handleCodeChange(event) {
        const inputValue = event.target.value;
        // Convert to uppercase and remove non-alphanumeric characters
        let cleanValue = '';
        for (let i = 0; i < inputValue.length && cleanValue.length < 6; i++) {
            const char = inputValue[i].toUpperCase();
            // Check if character is A-Z or 0-9
            const isUpperLetter = char >= 'A' && char <= 'Z';
            const isDigit = char >= '0' && char <= '9';
            if (isUpperLetter || isDigit) {
                cleanValue = cleanValue + char;
            }
        }
        setCode(cleanValue);
        setError('');
    }

    // Handle name change
    function handleNameChange(event) {
        setName(event.target.value);
        setError('');
    }

    // Handle form submission
    function handleSubmit(event) {
        event.preventDefault();
        setError('');

        // Validate code length
        if (code.length !== 6) {
            setError('Please enter a valid 6-digit code');
            return;
        }

        // Validate name for guests
        if (!isAuthenticated && !name.trim()) {
            setError('Please enter your name');
            return;
        }

        setIsLoading(true);

        // Simulate a small delay for UX
        setTimeout(function () {
            const quiz = getQuizByCode(code);

            if (!quiz) {
                setError('Quiz not found. Please check the code and try again.');
                setIsLoading(false);
                return;
            }

            // Set guest name if not authenticated
            if (!isAuthenticated) {
                setGuestName(name.trim());
            }

            setIsLoading(false);
            navigate('/custom-quiz/' + code.toUpperCase());
        }, 300);
    }

    // Handle navigate to create quiz
    function goToCreateQuiz() {
        navigate('/create-quiz');
    }

    // Handle navigate to login
    function goToLogin() {
        navigate('/login');
    }

    // Get user avatar letter
    let avatarLetter = 'U';
    if (user && user.name && user.name.length > 0) {
        avatarLetter = user.name.charAt(0).toUpperCase();
    }

    // Get user display name
    let userName = '';
    if (user && user.name) {
        userName = user.name;
    }

    // Determine if button should be disabled
    const isButtonDisabled = isLoading || code.length !== 6;

    return (
        <div className="min-h-screen pt-20 pb-12 px-4 flex items-center justify-center">
            <div className="w-full max-w-md">
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                            <KeyRound className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                            Join a Quiz
                        </h1>
                        <p className="text-slate-600 dark:text-slate-300 mt-2">
                            Enter the 6-digit code to join a custom quiz
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Code Input */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Quiz Code
                            </label>
                            <input
                                type="text"
                                value={code}
                                onChange={handleCodeChange}
                                placeholder="XXXXXX"
                                className="input w-full text-center text-2xl font-mono tracking-[0.5em] uppercase"
                                maxLength={6}
                                autoFocus
                            />
                        </div>

                        {/* Name Input (for guests) */}
                        {!isAuthenticated && (
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    <User className="w-4 h-4 inline mr-1" />
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={handleNameChange}
                                    placeholder="Enter your name"
                                    className="input w-full"
                                />
                            </div>
                        )}

                        {/* Already logged in message */}
                        {isAuthenticated && (
                            <div className="flex items-center gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-medium">
                                    {avatarLetter}
                                </div>
                                <div>
                                    <p className="font-medium text-slate-900 dark:text-white">
                                        {userName}
                                    </p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        Joining as logged-in user
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Error Message */}
                        {error && (
                            <div className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl">
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <p className="text-sm">{error}</p>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isButtonDisabled}
                            className="btn btn-primary w-full flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Finding Quiz...
                                </>
                            ) : (
                                <>
                                    Join Quiz
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Create Quiz Link */}
                    {isAuthenticated && (
                        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 text-center">
                            <p className="text-slate-600 dark:text-slate-300">
                                Want to create your own quiz?
                            </p>
                            <button
                                onClick={goToCreateQuiz}
                                className="text-primary-500 hover:text-primary-600 font-medium mt-1"
                            >
                                Create a Quiz →
                            </button>
                        </div>
                    )}

                    {/* Sign in prompt for guests */}
                    {!isAuthenticated && (
                        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 text-center">
                            <p className="text-slate-600 dark:text-slate-300">
                                Want to create your own quiz?
                            </p>
                            <button
                                onClick={goToLogin}
                                className="text-primary-500 hover:text-primary-600 font-medium mt-1"
                            >
                                Sign in to get started →
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default JoinQuiz;
