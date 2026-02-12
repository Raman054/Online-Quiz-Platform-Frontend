// Navbar.jsx - Main navigation bar component
import { useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, User, LogOut, Trophy, LayoutDashboard, ChevronDown, PlusCircle, KeyRound } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useOnClickOutside } from '../../hooks/useUtils';

function Navbar() {
    // State for mobile menu and profile dropdown
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Get theme and auth from context
    const { isDark, toggleTheme } = useTheme();
    const { user, isAuthenticated, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const profileRef = useRef(null);

    // Close profile dropdown when clicking outside
    useOnClickOutside(profileRef, function () {
        setIsProfileOpen(false);
    });

    // Navigation links configuration
    const navLinks = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, authRequired: true },
        { path: '/create-quiz', label: 'Create Quiz', icon: PlusCircle, authRequired: true },
        { path: '/join-quiz', label: 'Join Quiz', icon: KeyRound, authRequired: false },
        { path: '/leaderboard', label: 'Leaderboard', icon: Trophy, authRequired: false }
    ];

    // Check if a path is currently active
    function isActive(path) {
        return location.pathname === path;
    }

    // Handle logout
    function handleLogout() {
        logout();
        navigate('/');
        setIsProfileOpen(false);
    }

    // Toggle mobile menu
    function toggleMobileMenu() {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    }

    // Toggle profile dropdown
    function toggleProfileDropdown() {
        setIsProfileOpen(!isProfileOpen);
    }

    // Get user's first name initial for avatar
    let userInitial = 'U';
    if (user && user.name) {
        userInitial = user.name.charAt(0).toUpperCase();
    }

    // Get user's first name for display
    let userFirstName = 'User';
    if (user && user.name) {
        const nameParts = user.name.split(' ');
        userFirstName = nameParts[0];
    }

    // Filter nav links based on auth status
    function getVisibleNavLinks() {
        const visibleLinks = [];
        for (let i = 0; i < navLinks.length; i++) {
            const link = navLinks[i];
            // Show if auth not required, or if user is authenticated
            if (!link.authRequired || isAuthenticated) {
                visibleLinks.push(link);
            }
        }
        return visibleLinks;
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-xl group-hover:shadow-primary-500/30 transition-shadow">
                            <span className="text-white font-bold text-xl">Q</span>
                        </div>
                        <span className="text-xl font-bold text-slate-900 dark:text-white hidden sm:block">
                            Quiz<span className="text-primary-500">Master</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {getVisibleNavLinks().map(function (link) {
                            const Icon = link.icon;
                            let linkClass = 'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ';
                            if (isActive(link.path)) {
                                linkClass = linkClass + 'text-primary-600 bg-primary-50 dark:bg-primary-900/30 dark:text-primary-400';
                            } else {
                                linkClass = linkClass + 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';
                            }
                            return (
                                <Link key={link.path} to={link.path} className={linkClass}>
                                    <Icon className="w-4 h-4" />
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-2">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {isAuthenticated ? (
                            /* User Menu */
                            <div className="relative" ref={profileRef}>
                                <button
                                    onClick={toggleProfileDropdown}
                                    className="flex items-center gap-2 p-1.5 pr-3 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-medium">
                                        {userInitial}
                                    </div>
                                    <span className="hidden sm:block text-sm font-medium text-slate-700 dark:text-slate-200">
                                        {userFirstName}
                                    </span>
                                    <ChevronDown className={'w-4 h-4 text-slate-400 transition-transform ' + (isProfileOpen ? 'rotate-180' : '')} />
                                </button>

                                {/* Dropdown */}
                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-2">
                                        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                                            <p className="font-medium text-slate-900 dark:text-white">{user.name}</p>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                                        </div>
                                        <Link
                                            to="/profile"
                                            onClick={function () { setIsProfileOpen(false); }}
                                            className="flex items-center gap-3 px-4 py-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                                        >
                                            <User className="w-4 h-4" />
                                            My Profile
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-danger-500 hover:bg-danger-50 dark:hover:bg-danger-900/20"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* Auth Buttons (when logged out) */
                            <div className="hidden sm:flex items-center gap-2">
                                <Link
                                    to="/login"
                                    className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium transition-colors"
                                >
                                    Log in
                                </Link>
                                <Link
                                    to="/signup"
                                    className="btn btn-primary"
                                >
                                    Sign up
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={toggleMobileMenu}
                            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-800">
                        {isAuthenticated ? (
                            <div className="space-y-1">
                                {getVisibleNavLinks().map(function (link) {
                                    const Icon = link.icon;
                                    let linkClass = 'flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ';
                                    if (isActive(link.path)) {
                                        linkClass = linkClass + 'text-primary-600 bg-primary-50 dark:bg-primary-900/30';
                                    } else {
                                        linkClass = linkClass + 'text-slate-600 dark:text-slate-300';
                                    }
                                    return (
                                        <Link
                                            key={link.path}
                                            to={link.path}
                                            onClick={function () { setIsMobileMenuOpen(false); }}
                                            className={linkClass}
                                        >
                                            <Icon className="w-5 h-5" />
                                            {link.label}
                                        </Link>
                                    );
                                })}
                                <Link
                                    to="/profile"
                                    onClick={function () { setIsMobileMenuOpen(false); }}
                                    className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-slate-600 dark:text-slate-300"
                                >
                                    <User className="w-5 h-5" />
                                    My Profile
                                </Link>
                                <button
                                    onClick={function () { handleLogout(); setIsMobileMenuOpen(false); }}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-danger-500"
                                >
                                    <LogOut className="w-5 h-5" />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {getVisibleNavLinks().map(function (link) {
                                    const Icon = link.icon;
                                    let linkClass = 'flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ';
                                    if (isActive(link.path)) {
                                        linkClass = linkClass + 'text-primary-600 bg-primary-50 dark:bg-primary-900/30';
                                    } else {
                                        linkClass = linkClass + 'text-slate-600 dark:text-slate-300';
                                    }
                                    return (
                                        <Link
                                            key={link.path}
                                            to={link.path}
                                            onClick={function () { setIsMobileMenuOpen(false); }}
                                            className={linkClass}
                                        >
                                            <Icon className="w-5 h-5" />
                                            {link.label}
                                        </Link>
                                    );
                                })}
                                <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                                    <Link
                                        to="/login"
                                        onClick={function () { setIsMobileMenuOpen(false); }}
                                        className="block w-full px-4 py-3 text-center text-slate-600 dark:text-slate-300 font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        to="/signup"
                                        onClick={function () { setIsMobileMenuOpen(false); }}
                                        className="block w-full btn btn-primary text-center"
                                    >
                                        Sign up
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
