// Results.jsx - Quiz results page
import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    Trophy,
    RotateCcw,
    Share2,
    CheckCircle,
    XCircle,
    ArrowRight,
    Sparkles
} from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import QuestionCard from '../components/quiz/QuestionCard';
import { PageLoader } from '../components/common/Loading';

function Results() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Get quiz state from context
    const {
        currentQuiz,
        questions,
        answers,
        score,
        isCompleted,
        resetQuiz
    } = useQuiz();

    // Redirect if no completed quiz
    useEffect(function () {
        if (!isCompleted || !currentQuiz) {
            navigate('/dashboard');
        }
    }, [isCompleted, currentQuiz, navigate]);

    // Show loading if not ready
    if (!currentQuiz || !isCompleted) {
        return <PageLoader message="Loading results..." />;
    }

    // Calculate stats
    const totalQuestions = questions.length;
    const percentage = Math.round((score / totalQuestions) * 100);

    // Get grade based on percentage
    function getGrade() {
        if (percentage >= 90) {
            return { letter: 'A+', color: 'text-success-500', message: 'Outstanding!' };
        } else if (percentage >= 80) {
            return { letter: 'A', color: 'text-success-500', message: 'Excellent!' };
        } else if (percentage >= 70) {
            return { letter: 'B', color: 'text-primary-500', message: 'Great job!' };
        } else if (percentage >= 60) {
            return { letter: 'C', color: 'text-amber-500', message: 'Good effort!' };
        } else if (percentage >= 50) {
            return { letter: 'D', color: 'text-orange-500', message: 'Keep practicing!' };
        } else {
            return { letter: 'F', color: 'text-danger-500', message: 'Try again!' };
        }
    }

    const grade = getGrade();

    // Handle retry
    function handleRetry() {
        resetQuiz();
        navigate('/quiz/' + id);
    }

    // Handle share
    async function handleShare() {
        const text = 'I scored ' + score + '/' + totalQuestions + ' (' + percentage + '%) on ' + currentQuiz.title + '! Can you beat my score? 🎯';

        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'QuizMaster Score',
                    text: text,
                    url: window.location.origin
                });
            } catch (err) {
                console.log('Share cancelled');
            }
        } else {
            navigator.clipboard.writeText(text);
            alert('Score copied to clipboard!');
        }
    }

    // Get trophy background class
    let trophyBgClass = 'bg-gradient-to-br from-slate-400 to-slate-500';
    if (percentage >= 70) {
        trophyBgClass = 'bg-gradient-to-br from-yellow-400 to-amber-500';
    }

    // Calculate circle stroke dasharray
    const circleStroke = (percentage * 2.83) + ' 283';

    // Empty function for disabled QuestionCard
    function noOp() { }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
            <div className="max-w-4xl mx-auto px-4">
                {/* Result Header */}
                <Card className="p-8 mb-8 text-center relative overflow-hidden">
                    {/* Background decoration */}
                    {percentage >= 70 && (
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <Sparkles className="absolute top-4 left-4 w-6 h-6 text-yellow-400 animate-pulse" />
                            <Sparkles className="absolute top-8 right-8 w-4 h-4 text-yellow-400 animate-pulse delay-100" />
                            <Sparkles className="absolute bottom-4 right-4 w-5 h-5 text-yellow-400 animate-pulse delay-200" />
                        </div>
                    )}

                    {/* Trophy Icon */}
                    <div className={'w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ' + trophyBgClass}>
                        <Trophy className="w-12 h-12 text-white" />
                    </div>

                    {/* Grade */}
                    <div className={'text-6xl font-bold mb-2 ' + grade.color}>
                        {grade.letter}
                    </div>
                    <p className="text-xl text-slate-600 dark:text-slate-400 mb-6">
                        {grade.message}
                    </p>

                    {/* Score Circle */}
                    <div className="flex items-center justify-center gap-8 mb-6">
                        <div className="text-center">
                            <div className="relative w-32 h-32">
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="45"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        className="text-slate-200 dark:text-slate-700"
                                    />
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="45"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                        className={grade.color}
                                        strokeDasharray={circleStroke}
                                        style={{ transition: 'stroke-dasharray 1s ease-out' }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-3xl font-bold text-slate-900 dark:text-white">
                                        {percentage}%
                                    </span>
                                </div>
                            </div>
                            <p className="mt-2 text-slate-500 dark:text-slate-400">Score</p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
                        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800">
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                {score}/{totalQuestions}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Correct</p>
                        </div>
                        <div className="p-4 rounded-xl bg-success-50 dark:bg-success-900/20">
                            <p className="text-2xl font-bold text-success-600 dark:text-success-400">
                                {score}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Right</p>
                        </div>
                        <div className="p-4 rounded-xl bg-danger-50 dark:bg-danger-900/20">
                            <p className="text-2xl font-bold text-danger-600 dark:text-danger-400">
                                {totalQuestions - score}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Wrong</p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Button
                            variant="secondary"
                            onClick={handleRetry}
                            leftIcon={<RotateCcw className="w-5 h-5" />}
                        >
                            Retry Quiz
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={handleShare}
                            leftIcon={<Share2 className="w-5 h-5" />}
                        >
                            Share Score
                        </Button>
                        <Link to="/dashboard">
                            <Button rightIcon={<ArrowRight className="w-5 h-5" />}>
                                More Quizzes
                            </Button>
                        </Link>
                    </div>
                </Card>

                {/* Answer Review */}
                <div className="mb-8">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                        Review Your Answers
                    </h2>

                    <div className="space-y-4">
                        {questions.map(function (question, index) {
                            const userAnswer = answers[question.id];
                            const isCorrect = userAnswer === question.correctAnswer;

                            // Get icon background class
                            let iconBgClass = 'bg-danger-100 dark:bg-danger-900/30';
                            if (isCorrect) {
                                iconBgClass = 'bg-success-100 dark:bg-success-900/30';
                            }

                            // Get result text class
                            let resultTextClass = 'text-danger-600';
                            if (isCorrect) {
                                resultTextClass = 'text-success-600';
                            }

                            return (
                                <Card key={question.id} className="p-6">
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className={'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ' + iconBgClass}>
                                            {isCorrect ? (
                                                <CheckCircle className="w-5 h-5 text-success-600 dark:text-success-400" />
                                            ) : (
                                                <XCircle className="w-5 h-5 text-danger-600 dark:text-danger-400" />
                                            )}
                                        </div>
                                        <div>
                                            <span className="text-sm text-slate-500 dark:text-slate-400">
                                                Question {index + 1}
                                            </span>
                                            <span className={'ml-2 text-sm font-medium ' + resultTextClass}>
                                                {isCorrect ? 'Correct' : 'Incorrect'}
                                            </span>
                                        </div>
                                    </div>

                                    <QuestionCard
                                        question={question}
                                        selectedAnswer={userAnswer}
                                        onSelectAnswer={noOp}
                                        showResult
                                        disabled
                                    />
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Results;
