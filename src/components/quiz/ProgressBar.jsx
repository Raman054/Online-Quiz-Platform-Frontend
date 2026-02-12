// ProgressBar.jsx - Quiz progress bar component

function ProgressBar(props) {
    // Get props with defaults
    const current = props.current;
    const total = props.total;
    const showLabel = props.showLabel !== false; // Default true
    const showPercentage = props.showPercentage || false;
    const size = props.size || 'md';
    const className = props.className || '';

    // Calculate percentage
    let percentage = 0;
    if (total > 0) {
        percentage = (current / total) * 100;
    }

    // Size class
    let sizeClass = 'h-2';
    if (size === 'sm') {
        sizeClass = 'h-1';
    } else if (size === 'lg') {
        sizeClass = 'h-3';
    } else if (size === 'xl') {
        sizeClass = 'h-4';
    }

    // Width style for the progress bar
    const progressStyle = {
        width: percentage + '%'
    };

    return (
        <div className={className}>
            {/* Label */}
            {showLabel && (
                <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-slate-600 dark:text-slate-400">
                        Question {current} of {total}
                    </span>
                    {showPercentage && (
                        <span className="font-medium text-primary-600 dark:text-primary-400">
                            {Math.round(percentage)}%
                        </span>
                    )}
                </div>
            )}

            {/* Progress bar */}
            <div className={'w-full ' + sizeClass + ' bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden'}>
                <div
                    className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-500 ease-out"
                    style={progressStyle}
                />
            </div>
        </div>
    );
}

export default ProgressBar;
