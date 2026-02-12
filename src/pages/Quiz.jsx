// Quiz.jsx - Quiz taking page
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Flag, AlertCircle } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import useTimer from '../hooks/useTimer';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import Timer from '../components/quiz/Timer';
import ProgressBar from '../components/quiz/ProgressBar';
import QuestionCard from '../components/quiz/QuestionCard';
import { PageLoader } from '../components/common/Loading';

function Quiz() {
    // Get quiz ID from URL
    const { id } = useParams();
    const navigate = useNavigate();

    // Modal states
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [showTimeUpModal, setShowTimeUpModal] = useState(false);

    // Get quiz state from context
    const {
        currentQuiz,
        questions,
        currentQuestionIndex,
        answers,
        timeRemaining,
        isLoading,
        error,
        startQuiz,
        answerQuestion,
        nextQuestion,
        prevQuestion,
        goToQuestion,
        completeQuiz,
        resetQuiz
    } = useQuiz();

    // Calculate total time in seconds
    let totalTime = 0;
    if (currentQuiz && currentQuiz.duration) {
        totalTime = currentQuiz.duration * 60;
    }

    // Handle timer completion
    function handleTimeUp() {
        setShowTimeUpModal(true);
        handleSubmit();
    }

    // Use timer hook
    const timer = useTimer(timeRemaining, handleTimeUp);

    // Start quiz when component mounts
    useEffect(function () {
        if (id) {
            startQuiz(id);
        }
    }, [id]);

    // Start timer when quiz is ready
    useEffect(function () {
        if (currentQuiz && questions.length > 0 && !timer.isRunning) {
            timer.start();
        }
    }, [currentQuiz, questions]);

    // Get current question
    let currentQuestion = null;
    if (questions && questions.length > 0) {
        currentQuestion = questions[currentQuestionIndex];
    }

    // Check if first or last question
    const isFirstQuestion = currentQuestionIndex === 0;
    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    // Count answered and unanswered questions
    let answeredCount = 0;
    const answerKeys = Object.keys(answers);
    answeredCount = answerKeys.length;
    const unansweredCount = questions.length - answeredCount;

    // Handle quiz submission
    function handleSubmit() {
        timer.pause();
        completeQuiz();
        navigate('/results/' + id);
    }

    // Handle quit
    function handleQuit() {
        resetQuiz();
        navigate('/dashboard');
    }

    // Handle opening submit modal
    function openSubmitModal() {
        setShowSubmitModal(true);
    }

    // Handle closing submit modal
    function closeSubmitModal() {
        setShowSubmitModal(false);
    }

    // Handle going to results after time up
    function goToResults() {
        navigate('/results/' + id);
    }

    // Handle error - go back to dashboard
    function goToDashboard() {
        navigate('/dashboard');
    }

    // Get button class for question navigation dots
    function getQuestionDotClass(index, questionId) {
        let baseClass = 'w-8 h-8 rounded-lg text-sm font-medium transition-all hover:scale-105 ';

        if (index === currentQuestionIndex) {
            return baseClass + 'bg-primary-500 text-white scale-110';
        } else if (answers[questionId] !== undefined) {
            return baseClass + 'bg-success-100 dark:bg-success-900/30 text-success-600 dark:text-success-400';
        } else {
            return baseClass + 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400';
        }
    }

    // Show loading state
    if (isLoading) {
        return <PageLoader message="Loading quiz..." />;
    }

    // Show error state
    if (error) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
                <Card className="max-w-md w-full p-8 text-center">
                    <AlertCircle className="w-16 h-16 text-danger-500 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        Oops! Something went wrong
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">{error}</p>
                    <Button onClick={goToDashboard}>
                        Back to Dashboard
                    </Button>
                </Card>
            </div>
        );
    }

    // Show loading if quiz not ready
    if (!currentQuiz || !currentQuestion) {
        return <PageLoader message="Preparing quiz..." />;
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-6">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                            {currentQuiz.title}
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {currentQuiz.category} • {currentQuiz.difficulty}
                        </p>
                    </div>
                    <Timer
                        time={timer.time}
                        totalTime={totalTime}
                        size="sm"
                        showLabel={false}
                    />
                </div>

                {/* Progress */}
                <ProgressBar
                    current={currentQuestionIndex + 1}
                    total={questions.length}
                    showPercentage
                    className="mb-6"
                />

                {/* Question Navigation Dots */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {questions.map(function (q, index) {
                        return (
                            <button
                                key={q.id}
                                onClick={function () { goToQuestion(index); }}
                                className={getQuestionDotClass(index, q.id)}
                            >
                                {index + 1}
                            </button>
                        );
                    })}
                </div>

                {/* Question Card */}
                <Card className="p-6 mb-6">
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                        Question {currentQuestionIndex + 1} of {questions.length}
                    </div>
                    <QuestionCard
                        question={currentQuestion}
                        selectedAnswer={answers[currentQuestion.id]}
                        onSelectAnswer={answerQuestion}
                    />
                </Card>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                    <Button
                        variant="secondary"
                        onClick={prevQuestion}
                        disabled={isFirstQuestion}
                        leftIcon={<ChevronLeft className="w-5 h-5" />}
                    >
                        Previous
                    </Button>

                    <Button
                        variant="ghost"
                        onClick={openSubmitModal}
                        leftIcon={<Flag className="w-5 h-5" />}
                    >
                        Submit Quiz
                    </Button>

                    {isLastQuestion ? (
                        <Button
                            onClick={openSubmitModal}
                            rightIcon={<Flag className="w-5 h-5" />}
                        >
                            Finish Quiz
                        </Button>
                    ) : (
                        <Button
                            onClick={nextQuestion}
                            rightIcon={<ChevronRight className="w-5 h-5" />}
                        >
                            Next
                        </Button>
                    )}
                </div>

                {/* Submit Confirmation Modal */}
                <Modal
                    isOpen={showSubmitModal}
                    onClose={closeSubmitModal}
                    title="Submit Quiz?"
                >
                    <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                            <Flag className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                        </div>

                        <p className="text-slate-600 dark:text-slate-400 mb-4">
                            Are you sure you want to submit your quiz?
                        </p>

                        {unansweredCount > 0 && (
                            <div className="p-4 mb-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                                <p className="text-amber-700 dark:text-amber-400 text-sm">
                                    ⚠️ You have {unansweredCount} unanswered question{unansweredCount > 1 ? 's' : ''}
                                </p>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <Button
                                variant="secondary"
                                fullWidth
                                onClick={closeSubmitModal}
                            >
                                Continue Quiz
                            </Button>
                            <Button
                                fullWidth
                                onClick={handleSubmit}
                            >
                                Submit
                            </Button>
                        </div>
                    </div>
                </Modal>

                {/* Time Up Modal */}
                <Modal
                    isOpen={showTimeUpModal}
                    onClose={function () { }}
                    closeOnOverlay={false}
                    closeOnEscape={false}
                    showCloseButton={false}
                    title="Time's Up!"
                >
                    <div className="text-center">
                        <div className="text-6xl mb-4">⏰</div>
                        <p className="text-slate-600 dark:text-slate-400 mb-6">
                            Your time has run out. Your quiz will be submitted automatically.
                        </p>
                        <Button onClick={goToResults}>
                            View Results
                        </Button>
                    </div>
                </Modal>
            </div>
        </div>
    );
}

export default Quiz;
