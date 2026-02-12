// Layout.jsx - Main layout wrapper component
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function Layout(props) {
    // Get showFooter prop with default value of true
    let showFooter = true;
    if (props.showFooter === false) {
        showFooter = false;
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
            {/* Navigation bar */}
            <Navbar />

            {/* Main content area */}
            <main className="flex-1 pt-16">
                <Outlet />
            </main>

            {/* Footer - only show if showFooter is true */}
            {showFooter && <Footer />}
        </div>
    );
}

export default Layout;
