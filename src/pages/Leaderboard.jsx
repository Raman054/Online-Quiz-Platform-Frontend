// Leaderboard.jsx - Leaderboard page
import { useState } from 'react';
import { Trophy, Medal, Crown, TrendingUp } from 'lucide-react';
import Card from '../components/common/Card';
import { useAuth } from '../context/AuthContext';

function Leaderboard() {
    // Get user from auth context
    const { user } = useAuth();

    // State for filters
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [timeFrame, setTimeFrame] = useState('all-time');

    // Mock leaderboard data
    const leaderboardData = [
        { rank: 1, name: 'Alex Johnson', avatar: '🧑‍💻', score: 12500, quizzes: 156, streak: 45 },
        { rank: 2, name: 'Sarah Williams', avatar: '👩‍🔬', score: 11800, quizzes: 142, streak: 32 },
        { rank: 3, name: 'Michael Chen', avatar: '👨‍🎓', score: 10950, quizzes: 128, streak: 28 },
        { rank: 4, name: 'Emma Davis', avatar: '👩‍💼', score: 9800, quizzes: 115, streak: 21 },
        { rank: 5, name: 'James Wilson', avatar: '👨‍🏫', score: 9200, quizzes: 108, streak: 18 },
        { rank: 6, name: 'Olivia Brown', avatar: '👩‍🎨', score: 8750, quizzes: 98, streak: 15 },
        { rank: 7, name: 'William Taylor', avatar: '👨‍💻', score: 8100, quizzes: 92, streak: 12 },
        { rank: 8, name: 'Sophia Martinez', avatar: '👩‍🔧', score: 7650, quizzes: 85, streak: 10 },
        { rank: 9, name: 'Benjamin Lee', avatar: '👨‍🎤', score: 7200, quizzes: 78, streak: 8 },
        { rank: 10, name: 'Isabella Garcia', avatar: '👩‍⚕️', score: 6800, quizzes: 72, streak: 7 }
    ];

    // Current user rank data
    let currentUserName = 'Demo User';
    if (user && user.name) {
        currentUserName = user.name;
    }
    const currentUserRank = {
        rank: 42,
        name: currentUserName,
        avatar: '🎯',
        score: 2150,
        quizzes: 24,
        streak: 7
    };

    // Category options
    const categories = [
        { value: 'all', label: 'All Categories' },
        { value: 'technology', label: 'Technology' },
        { value: 'science', label: 'Science' },
        { value: 'history', label: 'History' },
        { value: 'geography', label: 'Geography' }
    ];

    // Time frame options
    const timeFrames = [
        { value: 'today', label: 'Today' },
        { value: 'week', label: 'This Week' },
        { value: 'month', label: 'This Month' },
        { value: 'all-time', label: 'All Time' }
    ];

    // Handle category change
    function handleCategoryChange(event) {
        setSelectedCategory(event.target.value);
    }

    // Handle time frame change
    function handleTimeFrameChange(event) {
        setTimeFrame(event.target.value);
    }

    // Get rank icon based on position
    function getRankIcon(rank) {
        if (rank === 1) {
            return <Crown className="w-6 h-6 text-yellow-500" />;
        } else if (rank === 2) {
            return <Medal className="w-6 h-6 text-slate-400" />;
        } else if (rank === 3) {
            return <Medal className="w-6 h-6 text-amber-600" />;
        } else {
            return <span className="text-lg font-bold text-slate-500">#{rank}</span>;
        }
    }

    // Get rank style based on position
    function getRankStyle(rank) {
        if (rank === 1) {
            return 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-yellow-200 dark:border-yellow-800';
        } else if (rank === 2) {
            return 'bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800/50 dark:to-gray-800/50 border-slate-200 dark:border-slate-700';
        } else if (rank === 3) {
            return 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border-orange-200 dark:border-orange-800';
        } else {
            return 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700';
        }
    }

    // Get first name from full name
    function getFirstName(fullName) {
        const parts = fullName.split(' ');
        return parts[0];
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 mb-4">
                        <Trophy className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                        Leaderboard
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        See how you stack up against other quiz masters
                    </p>
                </div>

                {/* Filters */}
                <Card className="p-4 mb-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <label className="text-sm text-slate-500 dark:text-slate-400 mb-1 block">
                                Category
                            </label>
                            <select
                                value={selectedCategory}
                                onChange={handleCategoryChange}
                                className="input"
                            >
                                {categories.map(function (cat) {
                                    return <option key={cat.value} value={cat.value}>{cat.label}</option>;
                                })}
                            </select>
                        </div>
                        <div className="flex-1">
                            <label className="text-sm text-slate-500 dark:text-slate-400 mb-1 block">
                                Time Period
                            </label>
                            <select
                                value={timeFrame}
                                onChange={handleTimeFrameChange}
                                className="input"
                            >
                                {timeFrames.map(function (tf) {
                                    return <option key={tf.value} value={tf.value}>{tf.label}</option>;
                                })}
                            </select>
                        </div>
                    </div>
                </Card>

                {/* Your Rank Card */}
                <Card className="p-6 mb-6 bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center text-3xl">
                                {currentUserRank.avatar}
                            </div>
                            <div>
                                <p className="text-white/80 text-sm">Your Ranking</p>
                                <p className="text-2xl font-bold">#{currentUserRank.rank}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-white/80 text-sm">Total Score</p>
                            <p className="text-2xl font-bold">{currentUserRank.score.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/20">
                        <div>
                            <p className="text-white/80 text-sm">Quizzes Completed</p>
                            <p className="text-xl font-bold">{currentUserRank.quizzes}</p>
                        </div>
                        <div>
                            <p className="text-white/80 text-sm">Current Streak</p>
                            <p className="text-xl font-bold">{currentUserRank.streak} 🔥</p>
                        </div>
                    </div>
                </Card>

                {/* Top 3 Podium */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    {/* 2nd Place */}
                    <div className="order-1 sm:order-1 pt-8">
                        <Card className="p-4 text-center bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-700 dark:to-slate-800 border-2 border-slate-300 dark:border-slate-600">
                            <Medal className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                            <div className="text-3xl mb-2">{leaderboardData[1].avatar}</div>
                            <p className="font-bold text-slate-900 dark:text-white text-sm truncate">
                                {getFirstName(leaderboardData[1].name)}
                            </p>
                            <p className="text-lg font-bold text-primary-500">
                                {leaderboardData[1].score.toLocaleString()}
                            </p>
                            <p className="text-xs text-slate-500">points</p>
                        </Card>
                    </div>

                    {/* 1st Place */}
                    <div className="order-2 sm:order-2">
                        <Card className="p-4 text-center bg-gradient-to-b from-yellow-100 to-amber-50 dark:from-yellow-900/30 dark:to-amber-900/20 border-2 border-yellow-400 dark:border-yellow-600 relative">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                <Crown className="w-8 h-8 text-yellow-500" />
                            </div>
                            <div className="text-4xl mb-2 mt-2">{leaderboardData[0].avatar}</div>
                            <p className="font-bold text-slate-900 dark:text-white truncate">
                                {getFirstName(leaderboardData[0].name)}
                            </p>
                            <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400">
                                {leaderboardData[0].score.toLocaleString()}
                            </p>
                            <p className="text-xs text-slate-500">points</p>
                        </Card>
                    </div>

                    {/* 3rd Place */}
                    <div className="order-3 sm:order-3 pt-12">
                        <Card className="p-4 text-center bg-gradient-to-b from-orange-100 to-amber-50 dark:from-orange-900/30 dark:to-amber-900/20 border-2 border-orange-300 dark:border-orange-700">
                            <Medal className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                            <div className="text-3xl mb-2">{leaderboardData[2].avatar}</div>
                            <p className="font-bold text-slate-900 dark:text-white text-sm truncate">
                                {getFirstName(leaderboardData[2].name)}
                            </p>
                            <p className="text-lg font-bold text-amber-600">
                                {leaderboardData[2].score.toLocaleString()}
                            </p>
                            <p className="text-xs text-slate-500">points</p>
                        </Card>
                    </div>
                </div>

                {/* Full Leaderboard */}
                <Card className="overflow-hidden">
                    <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                        <h2 className="font-bold text-slate-900 dark:text-white">Top Players</h2>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-700">
                        {leaderboardData.map(function (player) {
                            // Build row class
                            let rowClass = 'flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors';
                            if (player.rank <= 3) {
                                rowClass = rowClass + ' ' + getRankStyle(player.rank);
                            }

                            return (
                                <div key={player.rank} className={rowClass}>
                                    {/* Rank */}
                                    <div className="w-10 flex items-center justify-center">
                                        {getRankIcon(player.rank)}
                                    </div>

                                    {/* Avatar & Name */}
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <span className="text-2xl">{player.avatar}</span>
                                        <div className="min-w-0">
                                            <p className="font-medium text-slate-900 dark:text-white truncate">
                                                {player.name}
                                            </p>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                                {player.quizzes} quizzes • {player.streak}🔥 streak
                                            </p>
                                        </div>
                                    </div>

                                    {/* Score */}
                                    <div className="text-right">
                                        <p className="font-bold text-slate-900 dark:text-white">
                                            {player.score.toLocaleString()}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">points</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Card>
            </div>
        </div>
    );
}

export default Leaderboard;
