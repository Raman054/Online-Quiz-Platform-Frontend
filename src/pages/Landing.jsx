// Landing.jsx - Landing/home page
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Brain,
    Trophy,
    Zap,
    CheckCircle,
    BarChart2,
    Star,
    Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import CategoryCard from '../components/quiz/CategoryCard';
import { useQuiz } from '../context/QuizContext';

function Landing() {
    // Get auth state
    const { isAuthenticated } = useAuth();
    const { categories } = useQuiz();

    // Features list
    const features = [
        {
            icon: Brain,
            title: 'Smart Learning',
            description: 'Adaptive quizzes that match your skill level and help you grow.'
        },
        {
            icon: Zap,
            title: 'Instant Feedback',
            description: 'Get immediate results and detailed explanations for every question.'
        },
        {
            icon: Trophy,
            title: 'Compete & Win',
            description: 'Climb the leaderboard and earn achievements as you progress.'
        },
        {
            icon: BarChart2,
            title: 'Track Progress',
            description: 'Monitor your improvement with detailed analytics and insights.'
        }
    ];

    // Stats list
    const stats = [
        { value: '10K+', label: 'Active Users' },
        { value: '500+', label: 'Quizzes' },
        { value: '50K+', label: 'Questions' },
        { value: '4.9', label: 'User Rating', hasStar: true }
    ];

    // Testimonials list
    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Student',
            avatar: '👩‍🎓',
            content: 'QuizMaster helped me ace my exams! The variety of quizzes and instant feedback made learning fun.'
        },
        {
            name: 'Michael Chen',
            role: 'Developer',
            avatar: '👨‍💻',
            content: 'Great platform for testing programming knowledge. The tech quizzes are challenging and well-designed.'
        },
        {
            name: 'Emily Davis',
            role: 'Teacher',
            avatar: '👩‍🏫',
            content: 'I recommend QuizMaster to all my students. It\'s an excellent tool for self-assessment.'
        }
    ];

    // How it works steps
    const steps = [
        { step: '01', title: 'Create Account', desc: 'Sign up for free and set up your profile in seconds.' },
        { step: '02', title: 'Choose a Quiz', desc: 'Browse categories and pick a quiz that interests you.' },
        { step: '03', title: 'Start Learning', desc: 'Answer questions, get feedback, and track your progress.' }
    ];

    // Get first 8 categories
    function getDisplayCategories() {
        const displayCategories = [];
        for (let i = 0; i < 8 && i < categories.length; i++) {
            displayCategories.push(categories[i]);
        }
        return displayCategories;
    }

    // Render 5 stars
    function renderStars() {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(<Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />);
        }
        return stars;
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white">
                {/* Background Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/30 rounded-full blur-3xl" />
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-500/30 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
                    <div className="text-center max-w-4xl mx-auto">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-8">
                            <Sparkles className="w-4 h-4 text-yellow-400" />
                            <span>Over 10,000+ quizzes available</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                            Challenge Your Mind with{' '}
                            <span className="bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-400 bg-clip-text text-transparent">
                                QuizMaster
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                            Test your knowledge across hundreds of categories. Learn, compete, and track your progress with our interactive quiz platform.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            {isAuthenticated ? (
                                <Link to="/dashboard">
                                    <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                                        Go to Dashboard
                                    </Button>
                                </Link>
                            ) : (
                                <>
                                    <Link to="/signup">
                                        <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                                            Get Started Free
                                        </Button>
                                    </Link>
                                    <Link to="/login">
                                        <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                                            Sign In
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Stats */}
                        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map(function (stat) {
                                return (
                                    <div key={stat.label} className="text-center">
                                        <div className="flex items-center justify-center gap-1 text-3xl font-bold text-white">
                                            {stat.value}
                                            {stat.hasStar && <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />}
                                        </div>
                                        <p className="text-slate-400 mt-1">{stat.label}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                            className="fill-slate-50 dark:fill-slate-900"
                        />
                    </svg>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">Why Choose QuizMaster?</h2>
                        <p className="section-subtitle max-w-2xl mx-auto">
                            Everything you need to test your knowledge and improve your skills
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map(function (feature) {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={feature.title}
                                    className="card p-6 text-center hover:shadow-xl transition-shadow duration-300"
                                >
                                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                                        <Icon className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-20 bg-white dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">Explore Categories</h2>
                        <p className="section-subtitle max-w-2xl mx-auto">
                            Choose from a wide variety of topics and start learning today
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {getDisplayCategories().map(function (category) {
                            return <CategoryCard key={category.id} category={category} />;
                        })}
                    </div>

                    <div className="text-center mt-12">
                        <Link to={isAuthenticated ? "/dashboard" : "/signup"}>
                            <Button variant="secondary" size="lg">
                                View All Categories
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">How It Works</h2>
                        <p className="section-subtitle max-w-2xl mx-auto">
                            Get started in three simple steps
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {steps.map(function (item) {
                            return (
                                <div key={item.step} className="relative text-center">
                                    <div className="inline-block text-7xl font-bold text-primary-100 dark:text-primary-900/50 mb-4">
                                        {item.step}
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400">
                                        {item.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-white dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">What Our Users Say</h2>
                        <p className="section-subtitle max-w-2xl mx-auto">
                            Join thousands of satisfied learners
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map(function (testimonial) {
                            return (
                                <div key={testimonial.name} className="card p-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-4xl">{testimonial.avatar}</span>
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white">{testimonial.name}</h4>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
                                        </div>
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-400">{testimonial.content}</p>
                                    <div className="flex gap-1 mt-4">
                                        {renderStars()}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Test Your Knowledge?
                    </h2>
                    <p className="text-lg text-white/80 mb-8">
                        Join thousands of learners and start your quiz journey today.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to={isAuthenticated ? "/dashboard" : "/signup"}>
                            <Button
                                size="lg"
                                className="bg-white text-primary-600 hover:bg-slate-100 shadow-lg"
                            >
                                {isAuthenticated ? 'Go to Dashboard' : 'Start for Free'}
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2 text-white/80">
                            <CheckCircle className="w-5 h-5" />
                            <span>No credit card required</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Landing;
