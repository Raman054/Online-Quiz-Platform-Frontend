// Profile.jsx - User profile page
import { useState } from 'react';
import {
    User,
    Mail,
    Trophy,
    Target,
    TrendingUp,
    Calendar,
    Award,
    BarChart2,
    Edit2,
    Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';

function Profile() {
    // Get user from auth context
    const { user } = useAuth();

    // State for edit modal
    const [isEditing, setIsEditing] = useState(false);

    // Edit form state - separate useState for each field  
    let initialName = '';
    let initialEmail = '';
    if (user) {
        initialName = user.name || '';
        initialEmail = user.email || '';
    }
    const [editName, setEditName] = useState(initialName);
    const [editEmail, setEditEmail] = useState(initialEmail);

    // Mock stats for demo
    const userStats = {
        quizzesCompleted: 24,
        totalScore: 2150,
        averageScore: 85,
        rank: 42,
        streak: 7,
        badges: 12
    };

    // Mock quiz history
    const quizHistory = [
        {
            id: 1,
            title: 'JavaScript Fundamentals',
            category: 'Technology',
            score: 90,
            totalQuestions: 10,
            date: '2024-01-28',
            difficulty: 'medium'
        },
        {
            id: 2,
            title: 'Space Exploration',
            category: 'Science',
            score: 80,
            totalQuestions: 10,
            date: '2024-01-27',
            difficulty: 'easy'
        },
        {
            id: 3,
            title: 'World Capitals',
            category: 'Geography',
            score: 95,
            totalQuestions: 15,
            date: '2024-01-26',
            difficulty: 'easy'
        },
        {
            id: 4,
            title: 'React Mastery',
            category: 'Technology',
            score: 70,
            totalQuestions: 15,
            date: '2024-01-25',
            difficulty: 'hard'
        },
        {
            id: 5,
            title: 'Human Biology',
            category: 'Science',
            score: 85,
            totalQuestions: 12,
            date: '2024-01-24',
            difficulty: 'medium'
        }
    ];

    // Achievements list
    const achievements = [
        { icon: '🎯', name: 'First Quiz', desc: 'Complete your first quiz' },
        { icon: '🔥', name: '7-Day Streak', desc: 'Quiz for 7 days in a row' },
        { icon: '⭐', name: 'Perfect Score', desc: 'Score 100% on a quiz' },
        { icon: '🏆', name: 'Top 50', desc: 'Reach top 50 on leaderboard' },
        { icon: '🧠', name: 'Quiz Master', desc: 'Complete 25 quizzes' },
        { icon: '📚', name: 'Diverse Learner', desc: 'Complete quizzes in 5 categories' }
    ];

    // Handle save profile
    function handleSaveProfile() {
        // API call would go here
        setIsEditing(false);
    }

    // Handle open edit modal
    function openEditModal() {
        setIsEditing(true);
    }

    // Handle close edit modal
    function closeEditModal() {
        setIsEditing(false);
    }

    // Handle name change in edit form
    function handleNameChange(event) {
        setEditName(event.target.value);
    }

    // Handle email change in edit form
    function handleEmailChange(event) {
        setEditEmail(event.target.value);
    }

    // Get difficulty color class
    function getDifficultyColor(difficulty) {
        if (difficulty === 'easy') {
            return 'text-green-600 bg-green-100 dark:bg-green-900/30';
        } else if (difficulty === 'medium') {
            return 'text-amber-600 bg-amber-100 dark:bg-amber-900/30';
        } else if (difficulty === 'hard') {
            return 'text-red-600 bg-red-100 dark:bg-red-900/30';
        } else {
            return 'text-slate-600 bg-slate-100 dark:bg-slate-800';
        }
    }

    // Get score color class
    function getScoreColor(score) {
        if (score >= 90) {
            return 'text-success-600 dark:text-success-400';
        } else if (score >= 70) {
            return 'text-primary-600 dark:text-primary-400';
        } else if (score >= 50) {
            return 'text-amber-600 dark:text-amber-400';
        } else {
            return 'text-danger-600 dark:text-danger-400';
        }
    }

    // Format date for display
    function formatDate(dateString) {
        const date = new Date(dateString);
        const options = { month: 'short', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    }

    // Get user display name
    let displayName = 'Demo User';
    if (user && user.name) {
        displayName = user.name;
    }

    // Get user display email
    let displayEmail = 'demo@quizmaster.com';
    if (user && user.email) {
        displayEmail = user.email;
    }

    // Get user avatar letter
    let avatarLetter = 'U';
    if (user && user.name && user.name.length > 0) {
        avatarLetter = user.name.charAt(0).toUpperCase();
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Profile Header */}
                <Card className="p-6 sm:p-8 mb-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        {/* Avatar */}
                        <div className="relative">
                            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                                {avatarLetter}
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-success-500 border-4 border-white dark:border-slate-800 flex items-center justify-center">
                                <Check className="w-4 h-4 text-white" />
                            </div>
                        </div>

                        {/* User Info */}
                        <div className="flex-1">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                                        {displayName}
                                    </h1>
                                    <p className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                        <Mail className="w-4 h-4" />
                                        {displayEmail}
                                    </p>
                                    <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                                        Member since January 2024
                                    </p>
                                </div>
                                <Button
                                    variant="secondary"
                                    onClick={openEditModal}
                                    leftIcon={<Edit2 className="w-4 h-4" />}
                                >
                                    Edit Profile
                                </Button>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-3 gap-4 mt-6">
                                <div className="text-center p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                                        #{userStats.rank}
                                    </p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Global Rank</p>
                                </div>
                                <div className="text-center p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                                        {userStats.streak}🔥
                                    </p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Day Streak</p>
                                </div>
                                <div className="text-center p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                                        {userStats.badges}
                                    </p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Badges</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Stats Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card className="p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                                <Target className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{userStats.quizzesCompleted}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Quizzes Completed</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center flex-shrink-0">
                                <TrendingUp className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{userStats.totalScore.toLocaleString()}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Total Score</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                                <BarChart2 className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{userStats.averageScore}%</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Average Score</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                                <Trophy className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{userStats.badges}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Achievements</p>
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Quiz History */}
                    <div className="lg:col-span-2">
                        <Card className="p-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-primary-500" />
                                Recent Quizzes
                            </h2>

                            <div className="space-y-3">
                                {quizHistory.map(function (quiz) {
                                    return (
                                        <div
                                            key={quiz.id}
                                            className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                        >
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-medium text-slate-900 dark:text-white truncate">
                                                    {quiz.title}
                                                </h3>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-xs text-slate-500 dark:text-slate-400">
                                                        {quiz.category}
                                                    </span>
                                                    <span className="text-xs text-slate-300 dark:text-slate-600">•</span>
                                                    <span className={'text-xs px-2 py-0.5 rounded-full ' + getDifficultyColor(quiz.difficulty)}>
                                                        {quiz.difficulty}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className={'text-lg font-bold ' + getScoreColor(quiz.score)}>
                                                    {quiz.score}%
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                                    {formatDate(quiz.date)}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>
                    </div>

                    {/* Achievements */}
                    <div>
                        <Card className="p-6">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <Award className="w-5 h-5 text-amber-500" />
                                Achievements
                            </h2>

                            <div className="space-y-3">
                                {achievements.map(function (achievement, index) {
                                    return (
                                        <div
                                            key={index}
                                            className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                                        >
                                            <span className="text-2xl">{achievement.icon}</span>
                                            <div>
                                                <p className="font-medium text-slate-900 dark:text-white text-sm">
                                                    {achievement.name}
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                                    {achievement.desc}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Edit Profile Modal */}
                <Modal
                    isOpen={isEditing}
                    onClose={closeEditModal}
                    title="Edit Profile"
                >
                    <div className="space-y-4">
                        <Input
                            label="Full Name"
                            value={editName}
                            onChange={handleNameChange}
                            leftIcon={<User className="w-5 h-5" />}
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            value={editEmail}
                            onChange={handleEmailChange}
                            leftIcon={<Mail className="w-5 h-5" />}
                        />
                        <div className="flex gap-3 pt-4">
                            <Button
                                variant="secondary"
                                fullWidth
                                onClick={closeEditModal}
                            >
                                Cancel
                            </Button>
                            <Button fullWidth onClick={handleSaveProfile}>
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </Modal>
            </div>
        </div>
    );
}

export default Profile;
