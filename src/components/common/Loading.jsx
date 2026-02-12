// Loading.jsx - Various loading indicator components
import { Loader2 } from 'lucide-react';

// Spinner component
function Spinner(props) {
    const size = props.size || 'md';
    const className = props.className || '';

    // Determine size class
    let sizeClass = 'w-8 h-8';
    if (size === 'sm') {
        sizeClass = 'w-4 h-4';
    } else if (size === 'lg') {
        sizeClass = 'w-12 h-12';
    } else if (size === 'xl') {
        sizeClass = 'w-16 h-16';
    }

    return (
        <Loader2 className={'animate-spin text-primary-500 ' + sizeClass + ' ' + className} />
    );
}

// Full page loading component
function PageLoader(props) {
    const message = props.message || 'Loading...';

    return (
        <div className="fixed inset-0 bg-white dark:bg-slate-900 flex flex-col items-center justify-center z-50">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-primary-200 dark:border-primary-800 rounded-full" />
                <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium">{message}</p>
        </div>
    );
}

// Skeleton loading placeholder
function Skeleton(props) {
    const width = props.width || 'w-full';
    const height = props.height || 'h-4';
    const rounded = props.rounded || 'rounded-md';
    const className = props.className || '';

    const skeletonClass = width + ' ' + height + ' ' + rounded + ' bg-slate-200 dark:bg-slate-700 animate-pulse ' + className;

    return (
        <div className={skeletonClass} />
    );
}

// Card skeleton for loading state
function CardSkeleton() {
    return (
        <div className="card p-6 space-y-4">
            <Skeleton width="w-3/4" height="h-6" />
            <Skeleton width="w-full" height="h-4" />
            <Skeleton width="w-2/3" height="h-4" />
            <div className="flex gap-2 pt-2">
                <Skeleton width="w-20" height="h-8" rounded="rounded-full" />
                <Skeleton width="w-20" height="h-8" rounded="rounded-full" />
            </div>
        </div>
    );
}

// Quiz card skeleton for loading state
function QuizCardSkeleton() {
    return (
        <div className="card p-6 space-y-4">
            <div className="flex items-start gap-4">
                <Skeleton width="w-14" height="h-14" rounded="rounded-xl" />
                <div className="flex-1 space-y-2">
                    <Skeleton width="w-3/4" height="h-5" />
                    <Skeleton width="w-1/2" height="h-4" />
                </div>
            </div>
            <Skeleton width="w-full" height="h-4" />
            <div className="flex gap-2">
                <Skeleton width="w-16" height="h-6" rounded="rounded-full" />
                <Skeleton width="w-20" height="h-6" rounded="rounded-full" />
            </div>
        </div>
    );
}

// Inline loading indicator
function InlineLoader(props) {
    const text = props.text || 'Loading';

    return (
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Spinner size="sm" />
            <span>{text}...</span>
        </div>
    );
}

// Export all components
export { Spinner, PageLoader, Skeleton, CardSkeleton, QuizCardSkeleton, InlineLoader };
export default Spinner;
