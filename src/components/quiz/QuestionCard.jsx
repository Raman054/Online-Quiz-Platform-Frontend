// QuestionCard.jsx - Displays a quiz question with options
import { Check, X } from 'lucide-react';

function QuestionCard(props) {
    // Get props with defaults
    const question = props.question;
    const selectedAnswer = props.selectedAnswer;
    const onSelectAnswer = props.onSelectAnswer;
    const showResult = props.showResult || false;
    const disabled = props.disabled || false;

    // Get question data
    const questionId = question.id;
    const questionText = question.question;
    const options = question.options;
    const correctAnswer = question.correctAnswer;

    // Option labels
    const optionLabels = ['A', 'B', 'C', 'D'];

    // Function to get styles for an option
    function getOptionStyles(index) {
        const baseStyles = 'w-full p-4 rounded-xl border-2 text-left transition-all duration-200';

        if (showResult) {
            // Show correct answer in green
            if (index === correctAnswer) {
                return baseStyles + ' border-success-500 bg-success-50 dark:bg-success-900/20';
            }
            // Show wrong selected answer in red
            if (index === selectedAnswer && index !== correctAnswer) {
                return baseStyles + ' border-danger-500 bg-danger-50 dark:bg-danger-900/20';
            }
            // Other options are faded
            return baseStyles + ' border-slate-200 dark:border-slate-700 opacity-50';
        }

        // Currently selected option
        if (selectedAnswer === index) {
            return baseStyles + ' border-primary-500 bg-primary-50 dark:bg-primary-900/20 ring-2 ring-primary-500/20';
        }

        // Default unselected option
        return baseStyles + ' border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600 hover:bg-slate-50 dark:hover:bg-slate-800/50';
    }

    // Function to get icon for result
    function getOptionIcon(index) {
        if (!showResult) {
            return null;
        }

        if (index === correctAnswer) {
            return <Check className="w-5 h-5 text-success-500 flex-shrink-0" />;
        }
        if (index === selectedAnswer && index !== correctAnswer) {
            return <X className="w-5 h-5 text-danger-500 flex-shrink-0" />;
        }
        return null;
    }

    // Function to get label background class
    function getLabelClass(index) {
        let baseClass = 'w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0';

        if (showResult && index === correctAnswer) {
            return baseClass + ' bg-success-500 text-white';
        }
        if (showResult && index === selectedAnswer && index !== correctAnswer) {
            return baseClass + ' bg-danger-500 text-white';
        }
        if (selectedAnswer === index) {
            return baseClass + ' bg-primary-500 text-white';
        }
        return baseClass + ' bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300';
    }

    // Function to get text color class
    function getTextClass(index) {
        let baseClass = 'flex-1 font-medium';

        if (showResult) {
            if (index === correctAnswer) {
                return baseClass + ' text-success-700 dark:text-success-400';
            }
            if (index === selectedAnswer) {
                return baseClass + ' text-danger-700 dark:text-danger-400';
            }
            return baseClass + ' text-slate-500 dark:text-slate-400';
        }
        return baseClass + ' text-slate-700 dark:text-slate-200';
    }

    // Function to handle option click
    function handleOptionClick(index) {
        if (!disabled) {
            onSelectAnswer(questionId, index);
        }
    }

    return (
        <div className="animate-[fade-in_0.3s_ease-out]">
            {/* Question */}
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-6">
                {questionText}
            </h2>

            {/* Options */}
            <div className="space-y-3">
                {options.map(function (option, index) {
                    return (
                        <button
                            key={index}
                            onClick={function () { handleOptionClick(index); }}
                            disabled={disabled}
                            className={getOptionStyles(index)}
                        >
                            <div className="flex items-center gap-4">
                                {/* Option Label */}
                                <span className={getLabelClass(index)}>
                                    {optionLabels[index]}
                                </span>

                                {/* Option Text */}
                                <span className={getTextClass(index)}>
                                    {option}
                                </span>

                                {/* Result Icon */}
                                {getOptionIcon(index)}
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default QuestionCard;
