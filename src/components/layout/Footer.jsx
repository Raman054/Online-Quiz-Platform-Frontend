// Footer.jsx - Website footer component
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';

function Footer() {
    // Get current year for copyright
    const currentYear = new Date().getFullYear();

    // Footer links organized by section
    const productLinks = [
        { label: 'Features', path: '/#features' },
        { label: 'Categories', path: '/dashboard' },
        { label: 'Leaderboard', path: '/leaderboard' },
        { label: 'Pricing', path: '/#pricing' }
    ];

    const resourceLinks = [
        { label: 'Documentation', path: '/docs' },
        { label: 'Help Center', path: '/help' },
        { label: 'Blog', path: '/blog' },
        { label: 'Community', path: '/community' }
    ];

    const companyLinks = [
        { label: 'About Us', path: '/about' },
        { label: 'Careers', path: '/careers' },
        { label: 'Contact', path: '/contact' },
        { label: 'Privacy', path: '/privacy' }
    ];

    // Social media links
    const socialLinks = [
        { Icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
        { Icon: Github, href: 'https://github.com', label: 'GitHub' },
        { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' }
    ];

    return (
        <footer className="bg-slate-900 text-slate-300">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="col-span-2 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                                <span className="text-white font-bold text-xl">Q</span>
                            </div>
                            <span className="text-xl font-bold text-white">
                                Quiz<span className="text-primary-400">Master</span>
                            </span>
                        </Link>
                        <p className="text-sm text-slate-400 mb-4">
                            Challenge yourself with thousands of quizzes across multiple categories. Learn, compete, and have fun!
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map(function (social) {
                                const Icon = social.Icon;
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
                                        aria-label={social.label}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Product</h4>
                        <ul className="space-y-2">
                            {productLinks.map(function (link) {
                                return (
                                    <li key={link.label}>
                                        <Link
                                            to={link.path}
                                            className="text-sm hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Resources Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2">
                            {resourceLinks.map(function (link) {
                                return (
                                    <li key={link.label}>
                                        <Link
                                            to={link.path}
                                            className="text-sm hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2">
                            {companyLinks.map(function (link) {
                                return (
                                    <li key={link.label}>
                                        <Link
                                            to={link.path}
                                            className="text-sm hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-slate-400">
                            © {currentYear} QuizMaster. All rights reserved.
                        </p>
                        <p className="text-sm text-slate-400 flex items-center gap-1">
                            Made with <Heart className="w-4 h-4 text-danger-500 fill-danger-500" /> by QuizMaster Team
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
