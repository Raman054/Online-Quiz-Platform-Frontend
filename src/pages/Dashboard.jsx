// Dashboard.jsx - Main dashboard page
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, TrendingUp, Clock, Trophy, Target } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useQuiz } from '../context/QuizContext';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import QuizCard from '../components/quiz/QuizCard';
import CategoryCard from '../components/quiz/CategoryCard';
import { QuizCardSkeleton } from '../components/common/Loading';

function Dashboard() {
    // Get URL search params
    const [searchParams, setSearchParams] = useSearchParams();

    // State for filters
    const [searchQuery, setSearchQuery] = useState('');
    const categoryFromUrl = searchParams.get('category');
    const difficultyFromUrl = searchParams.get('difficulty');
    const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl || 'all');
    const [difficulty, setDifficulty] = useState(difficultyFromUrl || 'all');

    // Get user and quiz data from context
    const { user } = useAuth();
    const { quizzes, categories, isLoading } = useQuiz();

    // User stats - use default if not available
    let userStats = {
        quizzesCompleted: 15,
        totalScore: 1250,
        averageScore: 83,
        rank: 42
    };
    if (user && user.stats) {
        userStats = user.stats;
    }

    // Filter quizzes based on selected filters
    function getFilteredQuizzes() {
        const filteredQuizzes = [];

        for (let i = 0; i < quizzes.length; i++) {
            const quiz = quizzes[i];
            let shouldInclude = true;

            // Filter by category
            if (selectedCategory !== 'all') {
                if (quiz.category.toLowerCase() !== selectedCategory.toLowerCase()) {
                    shouldInclude = false;
                }
            }

            // Filter by difficulty
            if (difficulty !== 'all') {
                if (quiz.difficulty !== difficulty) {
                    shouldInclude = false;
                }
            }

            // Filter by search query
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                const titleMatch = quiz.title.toLowerCase().indexOf(query) !== -1;
                const descMatch = quiz.description.toLowerCase().indexOf(query) !== -1;
                const catMatch = quiz.category.toLowerCase().indexOf(query) !== -1;

                if (!titleMatch && !descMatch && !catMatch) {
                    shouldInclude = false;
                }
            }

            if (shouldInclude) {
                filteredQuizzes.push(quiz);
            }
        }

        return filteredQuizzes;
    }

    const filteredQuizzes = getFilteredQuizzes();

    // Handle category change
    function handleCategoryChange(category) {
        setSelectedCategory(category);
        const params = new URLSearchParams(searchParams);
        if (category === 'all') {
            params.delete('category');
        } else {
            params.set('category', category);
        }
        setSearchParams(params);
    }

    // Handle difficulty change
    function handleDifficultyChange(d) {
        setDifficulty(d);
        const params = new URLSearchParams(searchParams);
        if (d === 'all') {
            params.delete('difficulty');
        } else {
            params.set('difficulty', d);
        }
        setSearchParams(params);
    }

    // Handle search change
    function handleSearchChange(event) {
        setSearchQuery(event.target.value);
    }

    // Get user first name for greeting
    let firstName = 'Quiz Master';
    if (user && user.name) {
        const nameParts = user.name.split(' ');
        firstName = nameParts[0];
    }

    // Difficulty options
    const difficulties = [
        { value: 'all', label: 'All Levels' },
        { value: 'easy', label: 'Easy' },
        { value: 'medium', label: 'Medium' },
        { value: 'hard', label: 'Hard' }
    ];

    // Get difficulty button class
    function getDifficultyButtonClass(value) {
        let baseClass = 'px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-all ';

        if (difficulty === value) {
            return baseClass + 'bg-primary-500 text-white shadow-lg shadow-primary-500/25';
        } else if (value === 'easy') {
            return baseClass + 'text-green-600 bg-green-100 dark:bg-green-900/30';
        } else if (value === 'medium') {
            return baseClass + 'text-amber-600 bg-amber-100 dark:bg-amber-900/30';
        } else if (value === 'hard') {
            return baseClass + 'text-red-600 bg-red-100 dark:bg-red-900/30';
        } else {
            return baseClass + 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';
        }
    }

    // Get category button class
    function getCategoryButtonClass(categoryId) {
        let baseClass = 'px-4 py-2 rounded-full text-sm font-medium transition-colors ';

        if (selectedCategory === categoryId) {
            return baseClass + 'bg-slate-900 dark:bg-white text-white dark:text-slate-900';
        } else {
            return baseClass + 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600';
        }
    }

    // Get first 4 categories
    function getTopCategories() {
        const topCategories = [];
        for (let i = 0; i < 4 && i < categories.length; i++) {
            topCategories.push(categories[i]);
        }
        return topCategories;
    }

    // Render skeleton loaders
    function renderSkeletons() {
        const skeletons = [];
        for (let i = 0; i < 6; i++) {
            skeletons.push(<QuizCardSkeleton key={i} />);
        }
        return skeletons;
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Welcome Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                        Welcome back, {firstName}! 👋
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        Ready to challenge yourself? Pick a quiz and start learning.
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card className="p-4 sm:p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                                <Target className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {userStats.quizzesCompleted}
                                </p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Quizzes Completed
                                </p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-4 sm:p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center flex-shrink-0">
                                <TrendingUp className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {userStats.totalScore.toLocaleString()}
                                </p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Total Score
                                </p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-4 sm:p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                                <Trophy className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {userStats.averageScore}%
                                </p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Average Score
                                </p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-4 sm:p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                                <Clock className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                    #{userStats.rank}
                                </p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Global Rank
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Categories Section */}
                <div className="mb-10">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                        Browse Categories
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {getTopCategories().map(function (category) {
                            return <CategoryCard key={category.id} category={category} />;
                        })}
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="mb-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <Input
                                placeholder="Search quizzes..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                                leftIcon={<Search className="w-5 h-5" />}
                            />
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                            {difficulties.map(function (diff) {
                                return (
                                    <button
                                        key={diff.value}
                                        onClick={function () { handleDifficultyChange(diff.value); }}
                                        className={getDifficultyButtonClass(diff.value)}
                                    >
                                        {diff.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                    <button
                        onClick={function () { handleCategoryChange('all'); }}
                        className={getCategoryButtonClass('all')}
                    >
                        All Categories
                    </button>
                    {categories.map(function (category) {
                        return (
                            <button
                                key={category.id}
                                onClick={function () { handleCategoryChange(category.id); }}
                                className={getCategoryButtonClass(category.id) + ' flex items-center gap-2'}
                            >
                                <span>{category.icon}</span>
                                {category.name}
                            </button>
                        );
                    })}
                </div>

                {/* Quiz Grid */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Available Quizzes
                        </h2>
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                            {filteredQuizzes.length} quizzes found
                        </span>
                    </div>

                    {isLoading ? (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {renderSkeletons()}
                        </div>
                    ) : filteredQuizzes.length > 0 ? (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredQuizzes.map(function (quiz) {
                                return <QuizCard key={quiz.id} quiz={quiz} />;
                            })}
                        </div>
                    ) : (
                        <Card className="p-12 text-center">
                            <div className="text-6xl mb-4">🔍</div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                No quizzes found
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Try adjusting your filters or search query
                            </p>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
