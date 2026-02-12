// CustomQuiz.jsx - Take a custom quiz page
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCustomQuiz } from '../context/CustomQuizContext';

function CustomQuiz() {
    const { code } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const {
        currentCustomQuiz,
        currentQuestionIndex,
        answers,
        timeRemaining,
        guestName,
        startCustomQuiz,
        answerQuestion,
        nextQuestion,
        prevQuestion,
        goToQuestion,
        tickTimer,
        submitQuiz,
        resetCustomQuiz
    } = useCustomQuiz();

    // Local state
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

    // Start quiz on mount
    useEffect(function () {
        const success = startCustomQuiz(code);
        if (!success) {
            navigate('/join-quiz');
        }

        // Cleanup function
        return function () {
            // Don't reset if navigating to results
        };
    }, [code]);

    // Timer effect
    useEffect(function () {
        if (!currentCustomQuiz) {
            return;
        }
        if (timeRemaining <= 0) {
            return;
        }

        const timer = setInterval(function () {
            tickTimer();
        }, 1000);

        return function () {
            clearInterval(timer);
        };
    }, [currentCustomQuiz, timeRemaining]);

    // Auto-submit when time runs out
    useEffect(function () {
        if (timeRemaining === 0 && currentCustomQuiz && !isSubmitting) {
            handleSubmit();
        }
    }, [timeRemaining]);

    // Handle quiz submission
    function handleSubmit() {
        if (isSubmitting) {
            return;
        }
        setIsSubmitting(true);

        // Get participant info
        let participantId = '';
        let participantName = '';

        if (isAuthenticated && user) {
            participantId = user.id;
            participantName = user.name;
        } else {
            participantId = 'guest-' + Date.now();
            if (guestName) {
                participantName = guestName;
            } else {
                participantName = 'Anonymous';
            }
        }

        submitQuiz(participantId, participantName);

        // Navigate to results
        navigate('/custom-quiz-results/' + code);
    }

    // Format time as MM:SS
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        let minsString = mins.toString();
        if (minsString.length < 2) {
            minsString = '0' + minsString;
        }

        let secsString = secs.toString();
        if (secsString.length < 2) {
            secsString = '0' + secsString;
        }

        return minsString + ':' + secsString;
    }

    // Handle selecting an answer
    function handleSelectAnswer(optionIndex) {
        answerQuestion(currentQuestionIndex, optionIndex);
    }

    // Handle going to a specific question
    function handleGoToQuestion(index) {
        goToQuestion(index);
    }

    // Handle showing confirm submit modal
    function showConfirmModal() {
        setShowConfirmSubmit(true);
    }

    // Handle hiding confirm submit modal
    function hideConfirmModal() {
        setShowConfirmSubmit(false);
    }

    // Show loading state if quiz not loaded
    if (!currentCustomQuiz) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-slate-600 dark:text-slate-300">Loading quiz...</p>
                </div>
            </div>
        );
    }

    // Get current question and quiz info
    const currentQuestion = currentCustomQuiz.questions[currentQuestionIndex];
    const totalQuestions = currentCustomQuiz.questions.length;

    // Count answered questions
    let answeredCount = 0;
    const answerKeys = Object.keys(answers);
    answeredCount = answerKeys.length;

    const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
    const isTimeLow = timeRemaining <= 60;

    // Calculate progress percentage
    const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;

    // Get timer class based on time remaining
    let timerClass = 'flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-lg ';
    if (isTimeLow) {
        timerClass = timerClass + 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 animate-pulse';
    } else {
        timerClass = timerClass + 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white';
    }

    // Calculate unanswered count
    const unansweredCount = totalQuestions - answeredCount;

    return (
        <div className="min-h-screen pt-20 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-4 mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                                {currentCustomQuiz.title}
                            </h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400 ">
                                Question {currentQuestionIndex + 1} of {totalQuestions}
                            </p>
                        </div>

                        <div className={timerClass}>
                            <Clock className="w-5 h-5" />
                            {formatTime(timeRemaining)}
                        </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-300"
                            style={{ width: progressPercent + '%' }}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Question Panel */}
                    <div className="lg:col-span-3">
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
                                {currentQuestion.question}
                            </h2>

                            <div className="space-y-3">
                                {currentQuestion.options.map(function (option, index) {
                                    // Get button class based on selection
                                    let buttonClass = 'w-full p-4 text-left rounded-xl border-2 transition-all ';
                                    if (answers[currentQuestionIndex] === index) {
                                        buttonClass = buttonClass + 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300';
                                    } else {
                                        buttonClass = buttonClass + 'border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600 text-slate-700 dark:text-slate-200';
                                    }

                                    // Get option letter (A, B, C, D)
                                    const optionLetter = String.fromCharCode(65 + index);

                                    return (
                                        <button
                                            key={index}
                                            onClick={function () { handleSelectAnswer(index); }}
                                            className={buttonClass}
                                        >
                                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-sm font-medium mr-3">
                                                {optionLetter}
                                            </span>
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                                <button
                                    onClick={prevQuestion}
                                    disabled={currentQuestionIndex === 0}
                                    className="btn btn-outline flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Previous
                                </button>

                                {isLastQuestion ? (
                                    <button
                                        onClick={showConfirmModal}
                                        className="btn btn-primary"
                                    >
                                        Submit Quiz
                                    </button>
                                ) : (
                                    <button
                                        onClick={nextQuestion}
                                        className="btn btn-primary flex items-center gap-2"
                                    >
                                        Next
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Question Navigator */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-4 sticky top-24">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4 ">
                                Questions
                            </h3>
                            <div className="grid grid-cols-5 lg:grid-cols-3 gap-2">
                                {currentCustomQuiz.questions.map(function (question, index) {
                                    // Get button class based on state
                                    let navButtonClass = 'w-full aspect-square rounded-lg font-medium text-sm transition-all ';

                                    if (currentQuestionIndex === index) {
                                        navButtonClass = navButtonClass + 'bg-primary-500 text-white';
                                    } else if (answers[index] !== undefined) {
                                        navButtonClass = navButtonClass + 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
                                    } else {
                                        navButtonClass = navButtonClass + 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600';
                                    }

                                    return (
                                        <button
                                            key={index}
                                            onClick={function () { handleGoToQuestion(index); }}
                                            className={navButtonClass}
                                        >
                                            {index + 1}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                <p className="text-sm text-slate-600 dark:text-slate-300">
                                    Answered: <span className="font-semibold">{answeredCount}</span> / {totalQuestions}
                                </p>
                            </div>

                            <button
                                onClick={showConfirmModal}
                                className="btn btn-primary w-full mt-4"
                            >
                                Submit Quiz
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Confirm Submit Modal */}
            {showConfirmSubmit && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 max-w-md w-full animate-[scale-in_0.2s_ease-out]">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                                <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                                    Submit Quiz?
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    {unansweredCount > 0
                                        ? 'You have ' + unansweredCount + ' unanswered question(s)'
                                        : 'All questions answered'
                                    }
                                </p>
                            </div>
                        </div>

                        <p className="text-slate-600 dark:text-slate-300 mb-6">
                            Are you sure you want to submit? You cannot change your answers after submission.
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={hideConfirmModal}
                                className="flex-1 btn btn-outline"
                            >
                                Continue Quiz
                            </button>
                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="flex-1 btn btn-primary"
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CustomQuiz;
