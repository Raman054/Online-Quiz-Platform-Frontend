// QuizCard.jsx - Card component to display quiz information
import { Link } from 'react-router-dom';
import { Clock, HelpCircle, BarChart2, ChevronRight } from 'lucide-react';
import Card from '../common/Card';

function QuizCard(props) {
    // Get quiz data from props
    const quiz = props.quiz;
    const id = quiz.id;
    const title = quiz.title;
    const category = quiz.category;
    const difficulty = quiz.difficulty;
    const questionCount = quiz.questionCount;
    const duration = quiz.duration;
    const image = quiz.image;
    const description = quiz.description;

    // Get difficulty color class
    let difficultyClass = 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
    if (difficulty === 'easy') {
        difficultyClass = 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    } else if (difficulty === 'hard') {
        difficultyClass = 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    }

    return (
        <Link to={'/quiz/' + id}>
            <Card hover className="h-full group">
                <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 flex items-center justify-center text-3xl flex-shrink-0">
                            {image}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate">
                                {title}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{category}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                        {description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className={'px-2.5 py-1 rounded-full text-xs font-medium capitalize ' + difficultyClass}>
                            {difficulty}
                        </span>
                        <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                            <HelpCircle className="w-4 h-4" />
                            {questionCount} questions
                        </div>
                        <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                            <Clock className="w-4 h-4" />
                            {duration} min
                        </div>
                    </div>

                    {/* Action */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                            <BarChart2 className="w-4 h-4" />
                            <span>1.2k attempts</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 group-hover:gap-2 transition-all">
                            Start Quiz
                            <ChevronRight className="w-4 h-4" />
                        </span>
                    </div>
                </div>
            </Card>
        </Link>
    );
}

export default QuizCard;
