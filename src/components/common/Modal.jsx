// Modal.jsx - Reusable modal/popup component
import { useEffect } from 'react';
import { X } from 'lucide-react';

// Modal component
function Modal(props) {
    // Get props with defaults
    const isOpen = props.isOpen;
    const onClose = props.onClose;
    const title = props.title;
    const children = props.children;
    const size = props.size || 'md';
    const showCloseButton = props.showCloseButton !== false; // Default true
    const closeOnOverlay = props.closeOnOverlay !== false; // Default true
    const closeOnEscape = props.closeOnEscape !== false; // Default true
    const className = props.className || '';

    // Handle escape key press
    useEffect(function () {
        // Only add listener if closeOnEscape is true
        if (!closeOnEscape) {
            return;
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape' && isOpen) {
                onClose();
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        // Cleanup
        return function () {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose, closeOnEscape]);

    // Prevent body scroll when modal is open
    useEffect(function () {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup
        return function () {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Don't render if modal is closed
    if (!isOpen) {
        return null;
    }

    // Handle click on overlay
    function handleOverlayClick(event) {
        // Only close if clicked on the overlay itself (not the modal content)
        if (closeOnOverlay && event.target === event.currentTarget) {
            onClose();
        }
    }

    // Determine size class
    let sizeClass = 'max-w-lg';
    if (size === 'sm') {
        sizeClass = 'max-w-md';
    } else if (size === 'lg') {
        sizeClass = 'max-w-2xl';
    } else if (size === 'xl') {
        sizeClass = 'max-w-4xl';
    } else if (size === 'full') {
        sizeClass = 'max-w-[95vw]';
    }

    // Modal classes
    const modalClass = 'relative w-full ' + sizeClass + ' bg-white dark:bg-slate-800 rounded-2xl shadow-2xl ' + className;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={handleOverlayClick}
        >
            {/* Dark backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

            {/* Modal content */}
            <div className={modalClass}>
                {/* Header */}
                {(title || showCloseButton) && (
                    <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-700">
                        {title && (
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                {title}
                            </h2>
                        )}
                        {showCloseButton && (
                            <button
                                onClick={onClose}
                                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                )}

                {/* Body */}
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Modal;
