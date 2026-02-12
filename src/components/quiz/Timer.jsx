// Timer.jsx - Circular countdown timer component

function Timer(props) {
    // Get props with defaults
    const time = props.time;
    const totalTime = props.totalTime;
    const size = props.size || 'md';
    const showLabel = props.showLabel !== false; // Default true
    const className = props.className || '';

    // Size configurations
    let containerClass = 'w-24 h-24';
    let textClass = 'text-lg';
    let strokeWidth = 4;

    if (size === 'sm') {
        containerClass = 'w-16 h-16';
        textClass = 'text-sm';
        strokeWidth = 3;
    } else if (size === 'lg') {
        containerClass = 'w-32 h-32';
        textClass = 'text-2xl';
        strokeWidth = 5;
    }

    // Calculate percentage of time remaining
    let percentage = 0;
    if (totalTime > 0) {
        percentage = (time / totalTime) * 100;
    }

    // Circle calculations
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    // Determine color based on time remaining
    let colorClass = 'text-danger-500';
    if (percentage > 50) {
        colorClass = 'text-success-500';
    } else if (percentage > 25) {
        colorClass = 'text-amber-500';
    }

    // Format time as M:SS
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;

        let secondsString = secs.toString();
        if (secs < 10) {
            secondsString = '0' + secs;
        }

        return minutes + ':' + secondsString;
    }

    return (
        <div className={'relative ' + containerClass + ' ' + className}>
            <svg className="w-full h-full timer-circle" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className="timer-circle-bg text-slate-200 dark:text-slate-700"
                    strokeWidth={strokeWidth}
                />
                {/* Progress circle */}
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className={'timer-circle-progress ' + colorClass}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                />
            </svg>

            {/* Time Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={'font-bold ' + textClass + ' text-slate-900 dark:text-white'}>
                    {formatTime(time)}
                </span>
                {showLabel && (
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                        remaining
                    </span>
                )}
            </div>
        </div>
    );
}

export default Timer;
