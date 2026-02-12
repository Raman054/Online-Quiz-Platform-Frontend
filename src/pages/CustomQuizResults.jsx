// CustomQuizResults.jsx - Custom quiz results and leaderboard page
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Trophy, Clock, Target, Share2, Copy, Check, Home, RotateCcw, Medal } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCustomQuiz } from '../context/CustomQuizContext';

function CustomQuizResults() {
    const { code } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const { getQuizByCode, getLeaderboard, quizResult, guestName, resetCustomQuiz } = useCustomQuiz();

    // Local state
    const [copied, setCopied] = useState(false);

    // Get quiz and leaderboard data
    const quiz = getQuizByCode(code);
    const leaderboard = getLeaderboard(code);

    // Redirect if no quiz found
    useEffect(function () {
        if (!quiz) {
            navigate('/join-quiz');
        }
    }, [quiz]);

    // Copy code to clipboard
    function copyCode() {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(function () {
            setCopied(false);
        }, 2000);
    }

    // Handle play again
    function handlePlayAgain() {
        resetCustomQuiz();
        navigate('/custom-quiz/' + code);
    }

    // Handle share button click
    function handleShare() {
        if (navigator.share) {
            navigator.share({
                title: quiz.title,
                text: 'Join my quiz "' + quiz.title + '" with code: ' + code,
                url: window.location.origin + '/join-quiz'
            });
        } else {
            copyCode();
        }
    }

    // Return null if no quiz
    if (!quiz) {
        return null;
    }

    // Get participant name
    let participantName = '';
    if (isAuthenticated && user && user.name) {
        participantName = user.name;
    } else if (guestName) {
        participantName = guestName;
    } else {
        participantName = 'Anonymous';
    }

    // Find current result from leaderboard
    let currentResult = quizResult;
    if (!currentResult) {
        for (let i = 0; i < leaderboard.length; i++) {
            if (leaderboard[i].participantName === participantName) {
                currentResult = leaderboard[i];
                break;
            }
        }
    }

    // Find user rank
    let userRank = 0;
    for (let i = 0; i < leaderboard.length; i++) {
        if (leaderboard[i].participantName === participantName) {
            userRank = i + 1;
            break;
        }
    }

    // Format time as Xm Xs
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins + 'm ' + secs + 's';
    }

    // Get rank badge class
    function getRankBadge(rank) {
        if (rank === 1) {
            return 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white';
        } else if (rank === 2) {
            return 'bg-gradient-to-br from-slate-300 to-slate-400 text-white';
        } else if (rank === 3) {
            return 'bg-gradient-to-br from-amber-600 to-amber-700 text-white';
        } else {
            return 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300';
        }
    }

    // Get performance message based on percentage
    function getPerformanceMessage(percentage) {
        if (percentage >= 90) {
            return { text: 'Outstanding!', emoji: '🏆' };
        } else if (percentage >= 70) {
            return { text: 'Great job!', emoji: '🌟' };
        } else if (percentage >= 50) {
            return { text: 'Good effort!', emoji: '👍' };
        } else {
            return { text: 'Keep practicing!', emoji: '💪' };
        }
    }

    // Get performance for current result
    let performance = null;
    if (currentResult) {
        performance = getPerformanceMessage(currentResult.percentage);
    }

    // Get participant count text
    let participantCountText = '';
    if (leaderboard.length === 1) {
        participantCountText = '1 participant has completed this quiz';
    } else {
        participantCountText = leaderboard.length + ' participants have completed this quiz';
    }

    // Get score color class
    function getScoreColorClass(percentage) {
        if (percentage >= 70) {
            return 'text-green-500';
        } else if (percentage >= 50) {
            return 'text-amber-500';
        } else {
            return 'text-red-500';
        }
    }

    // Get rank medal emoji
    function getRankEmoji(rank) {
        if (rank === 1) {
            return '🥇';
        } else if (rank === 2) {
            return '🥈';
        } else if (rank === 3) {
            return '🥉';
        } else {
            return null;
        }
    }

    return (
        <div className="min-h-screen pt-20 pb-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Results Header */}
                {currentResult && performance && (
                    <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl shadow-xl p-8 text-white text-center mb-8">
                        <div className="text-6xl mb-4">{performance.emoji}</div>
                        <h1 className="text-3xl font-bold mb-2">{performance.text}</h1>
                        <p className="text-white/80 mb-6">
                            You completed "{quiz.title}"
                        </p>

                        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                            <div className="bg-white/20 backdrop-blur rounded-xl p-4">
                                <Target className="w-6 h-6 mx-auto mb-2" />
                                <p className="text-2xl font-bold">{currentResult.score}/{currentResult.totalQuestions}</p>
                                <p className="text-sm text-white/80">Score</p>
                            </div>
                            <div className="bg-white/20 backdrop-blur rounded-xl p-4">
                                <Trophy className="w-6 h-6 mx-auto mb-2" />
                                <p className="text-2xl font-bold">{currentResult.percentage}%</p>
                                <p className="text-sm text-white/80">Accuracy</p>
                            </div>
                            <div className="bg-white/20 backdrop-blur rounded-xl p-4">
                                <Clock className="w-6 h-6 mx-auto mb-2" />
                                <p className="text-2xl font-bold">{formatTime(currentResult.timeTaken)}</p>
                                <p className="text-sm text-white/80">Time</p>
                            </div>
                        </div>

                        {userRank > 0 && (
                            <div className="mt-6 inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-2">
                                <Medal className="w-5 h-5" />
                                <span>You ranked #{userRank} on the leaderboard</span>
                            </div>
                        )}
                    </div>
                )}

                {/* Actions and Share */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 mb-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="font-semibold text-slate-900 dark:text-white">Share this quiz</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Invite friends to take this quiz
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 rounded-xl px-4 py-2">
                                <span className="font-mono font-bold text-lg tracking-widest text-primary-600 dark:text-primary-400">
                                    {code}
                                </span>
                                <button
                                    onClick={copyCode}
                                    className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                                >
                                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-slate-500" />}
                                </button>
                            </div>

                            <button
                                onClick={handleShare}
                                className="btn btn-outline flex items-center gap-2"
                            >
                                <Share2 className="w-4 h-4" />
                                Share
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                        <button
                            onClick={handlePlayAgain}
                            className="btn btn-outline flex items-center gap-2"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Play Again
                        </button>
                        <Link to="/join-quiz" className="btn btn-outline flex items-center gap-2">
                            Join Another Quiz
                        </Link>
                        {isAuthenticated && (
                            <Link to="/create-quiz" className="btn btn-primary flex items-center gap-2">
                                Create Your Own Quiz
                            </Link>
                        )}
                        <Link to="/" className="btn btn-ghost flex items-center gap-2">
                            <Home className="w-4 h-4" />
                            Home
                        </Link>
                    </div>
                </div>

                {/* Leaderboard */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden">
                    <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <Trophy className="w-6 h-6 text-amber-500" />
                            Leaderboard
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            {participantCountText}
                        </p>
                    </div>

                    {leaderboard.length === 0 ? (
                        <div className="p-12 text-center">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                                <Trophy className="w-8 h-8 text-slate-400" />
                            </div>
                            <p className="text-slate-500 dark:text-slate-400">
                                No participants yet. Be the first to complete this quiz!
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-200 dark:divide-slate-700">
                            {leaderboard.map(function (participant, index) {
                                const rank = index + 1;
                                const isCurrentUser = participant.participantName === participantName;
                                const rankEmoji = getRankEmoji(rank);

                                // Get row class
                                let rowClass = 'flex items-center gap-4 p-4';
                                if (isCurrentUser) {
                                    rowClass = rowClass + ' bg-primary-50 dark:bg-primary-900/20';
                                }

                                // Get name class
                                let nameClass = 'font-medium truncate';
                                if (isCurrentUser) {
                                    nameClass = nameClass + ' text-primary-600 dark:text-primary-400';
                                } else {
                                    nameClass = nameClass + ' text-slate-900 dark:text-white';
                                }

                                return (
                                    <div
                                        key={participant.participantId + '-' + index}
                                        className={rowClass}
                                    >
                                        <div className={'w-10 h-10 rounded-full flex items-center justify-center font-bold ' + getRankBadge(rank)}>
                                            {rankEmoji ? (
                                                <span>{rankEmoji}</span>
                                            ) : (
                                                rank
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <p className={nameClass}>
                                                {participant.participantName}
                                                {isCurrentUser && <span className="ml-2 text-xs">(You)</span>}
                                            </p>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                                {formatTime(participant.timeTaken)}
                                            </p>
                                        </div>

                                        <div className="text-right">
                                            <p className="font-bold text-slate-900 dark:text-white">
                                                {participant.score}/{participant.totalQuestions}
                                            </p>
                                            <p className={'text-sm font-medium ' + getScoreColorClass(participant.percentage)}>
                                                {participant.percentage}%
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CustomQuizResults;
