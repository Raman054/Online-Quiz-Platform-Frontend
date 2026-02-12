// QuizContext.jsx - Manages quiz state for the application
import { createContext, useContext, useState } from 'react';

// Create the context
const QuizContext = createContext();

// Sample quiz data for demo
const sampleQuizzes = [
    {
        id: 'tech-1',
        title: 'JavaScript Fundamentals',
        category: 'Technology',
        difficulty: 'medium',
        questionCount: 10,
        duration: 10,
        image: '🚀',
        description: 'Test your knowledge of JavaScript basics including variables, functions, and more.'
    },
    {
        id: 'tech-2',
        title: 'React Mastery',
        category: 'Technology',
        difficulty: 'hard',
        questionCount: 15,
        duration: 15,
        image: '⚛️',
        description: 'Advanced React concepts including hooks, context, and performance optimization.'
    },
    {
        id: 'science-1',
        title: 'Space Exploration',
        category: 'Science',
        difficulty: 'easy',
        questionCount: 10,
        duration: 8,
        image: '🌌',
        description: 'Explore the wonders of our solar system and beyond.'
    },
    {
        id: 'science-2',
        title: 'Human Biology',
        category: 'Science',
        difficulty: 'medium',
        questionCount: 12,
        duration: 12,
        image: '🧬',
        description: 'Learn about the incredible human body and its systems.'
    },
    {
        id: 'history-1',
        title: 'World War II',
        category: 'History',
        difficulty: 'medium',
        questionCount: 10,
        duration: 10,
        image: '📜',
        description: 'Test your knowledge of one of history\'s most significant conflicts.'
    },
    {
        id: 'geo-1',
        title: 'World Capitals',
        category: 'Geography',
        difficulty: 'easy',
        questionCount: 15,
        duration: 8,
        image: '🌍',
        description: 'How well do you know the capitals of countries around the world?'
    },
    {
        id: 'sports-1',
        title: 'Football Legends',
        category: 'Sports',
        difficulty: 'medium',
        questionCount: 10,
        duration: 10,
        image: '⚽',
        description: 'Test your knowledge about football history and legendary players.'
    },
    {
        id: 'music-1',
        title: 'Classic Rock',
        category: 'Music',
        difficulty: 'medium',
        questionCount: 12,
        duration: 10,
        image: '🎸',
        description: 'From Led Zeppelin to Pink Floyd, test your classic rock knowledge.'
    }
];

// Sample questions for each quiz
const sampleQuestions = {
    'tech-1': [
        {
            id: 1,
            question: 'What keyword is used to declare a variable in JavaScript that cannot be reassigned?',
            options: ['var', 'let', 'const', 'static'],
            correctAnswer: 2
        },
        {
            id: 2,
            question: 'Which method adds an element to the end of an array?',
            options: ['unshift()', 'push()', 'pop()', 'shift()'],
            correctAnswer: 1
        },
        {
            id: 3,
            question: 'What does "===" compare in JavaScript?',
            options: ['Only values', 'Only types', 'Both value and type', 'Neither'],
            correctAnswer: 2
        },
        {
            id: 4,
            question: 'Which is NOT a JavaScript data type?',
            options: ['string', 'boolean', 'float', 'undefined'],
            correctAnswer: 2
        },
        {
            id: 5,
            question: 'What is the output of typeof null?',
            options: ['null', 'undefined', 'object', 'boolean'],
            correctAnswer: 2
        },
        {
            id: 6,
            question: 'Which method is used to remove whitespace from both ends of a string?',
            options: ['strip()', 'trim()', 'clean()', 'remove()'],
            correctAnswer: 1
        },
        {
            id: 7,
            question: 'What is a closure in JavaScript?',
            options: ['A function with no parameters', 'A function that has access to its outer scope', 'A way to close browser windows', 'A method to end loops'],
            correctAnswer: 1
        },
        {
            id: 8,
            question: 'Which array method creates a new array with elements that pass a test?',
            options: ['map()', 'forEach()', 'filter()', 'reduce()'],
            correctAnswer: 2
        },
        {
            id: 9,
            question: 'What is the purpose of the "this" keyword?',
            options: ['To declare variables', 'To refer to the current object', 'To create loops', 'To import modules'],
            correctAnswer: 1
        },
        {
            id: 10,
            question: 'Which statement is used to handle errors in JavaScript?',
            options: ['if-else', 'try-catch', 'for-in', 'switch-case'],
            correctAnswer: 1
        }
    ],
    'science-1': [
        {
            id: 1,
            question: 'Which planet is known as the Red Planet?',
            options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
            correctAnswer: 1
        },
        {
            id: 2,
            question: 'What is the largest planet in our solar system?',
            options: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'],
            correctAnswer: 2
        },
        {
            id: 3,
            question: 'How many moons does Earth have?',
            options: ['None', 'One', 'Two', 'Three'],
            correctAnswer: 1
        },
        {
            id: 4,
            question: 'What is the closest star to Earth?',
            options: ['Proxima Centauri', 'Alpha Centauri', 'The Sun', 'Sirius'],
            correctAnswer: 2
        },
        {
            id: 5,
            question: 'Which planet has the Great Red Spot?',
            options: ['Mars', 'Jupiter', 'Neptune', 'Saturn'],
            correctAnswer: 1
        },
        {
            id: 6,
            question: 'What galaxy do we live in?',
            options: ['Andromeda', 'Milky Way', 'Triangulum', 'Whirlpool'],
            correctAnswer: 1
        },
        {
            id: 7,
            question: 'Which planet is famous for its rings?',
            options: ['Jupiter', 'Uranus', 'Saturn', 'Neptune'],
            correctAnswer: 2
        },
        {
            id: 8,
            question: 'What is the hottest planet in our solar system?',
            options: ['Mercury', 'Venus', 'Mars', 'Jupiter'],
            correctAnswer: 1
        },
        {
            id: 9,
            question: 'How long does it take for light from the Sun to reach Earth?',
            options: ['8 seconds', '8 minutes', '8 hours', '8 days'],
            correctAnswer: 1
        },
        {
            id: 10,
            question: 'What is the name of NASA\'s most famous space telescope?',
            options: ['Kepler', 'Hubble', 'Spitzer', 'Chandra'],
            correctAnswer: 1
        }
    ]
};

// Add same questions for other quizzes (for demo purposes)
sampleQuestions['tech-2'] = sampleQuestions['tech-1'];
sampleQuestions['science-2'] = sampleQuestions['tech-1'];
sampleQuestions['history-1'] = sampleQuestions['tech-1'];
sampleQuestions['geo-1'] = sampleQuestions['tech-1'];
sampleQuestions['sports-1'] = sampleQuestions['tech-1'];
sampleQuestions['music-1'] = sampleQuestions['tech-1'];

// Categories list
const categories = [
    { id: 'technology', name: 'Technology', icon: '💻', color: 'from-blue-500 to-cyan-500', count: 25 },
    { id: 'science', name: 'Science', icon: '🔬', color: 'from-green-500 to-emerald-500', count: 18 },
    { id: 'history', name: 'History', icon: '📚', color: 'from-amber-500 to-orange-500', count: 15 },
    { id: 'geography', name: 'Geography', icon: '🌍', color: 'from-teal-500 to-cyan-500', count: 12 },
    { id: 'sports', name: 'Sports', icon: '⚽', color: 'from-red-500 to-pink-500', count: 20 },
    { id: 'music', name: 'Music', icon: '🎵', color: 'from-purple-500 to-violet-500', count: 14 },
    { id: 'movies', name: 'Movies', icon: '🎬', color: 'from-rose-500 to-red-500', count: 22 },
    { id: 'art', name: 'Art', icon: '🎨', color: 'from-pink-500 to-fuchsia-500', count: 10 }
];

// QuizProvider component - wraps the app and provides quiz state
function QuizProvider({ children }) {
    // Using multiple useState instead of useReducer (easier to understand)
    const [quizzes, setQuizzes] = useState(sampleQuizzes);
    const [currentQuiz, setCurrentQuiz] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [score, setScore] = useState(0);
    const [timeRemaining, setTimeRemaining] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Function to start a quiz
    function startQuiz(quizId) {
        setIsLoading(true);

        // Simulate loading delay (like an API call)
        setTimeout(function() {
            // Find the quiz by id
            let foundQuiz = null;
            for (let i = 0; i < sampleQuizzes.length; i++) {
                if (sampleQuizzes[i].id === quizId) {
                    foundQuiz = sampleQuizzes[i];
                    break;
                }
            }

            // Get questions for this quiz
            let quizQuestions = sampleQuestions[quizId];
            if (!quizQuestions) {
                quizQuestions = sampleQuestions['tech-1'];
            }

            if (foundQuiz) {
                // Set all the quiz state
                setCurrentQuiz(foundQuiz);
                setQuestions(quizQuestions);
                setCurrentQuestionIndex(0);
                setAnswers({});
                setScore(0);
                setTimeRemaining(foundQuiz.duration * 60);
                setIsCompleted(false);
                setIsLoading(false);
                setError(null);
            } else {
                setError('Quiz not found');
                setIsLoading(false);
            }
        }, 500);
    }

    // Function to save an answer
    function answerQuestion(questionId, answerIndex) {
        // Create a copy of answers and add the new answer
        const newAnswers = {};
        // Copy existing answers
        for (let key in answers) {
            newAnswers[key] = answers[key];
        }
        // Add new answer
        newAnswers[questionId] = answerIndex;
        setAnswers(newAnswers);
    }

    // Function to go to next question
    function nextQuestion() {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    }

    // Function to go to previous question
    function prevQuestion() {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    }

    // Function to go to a specific question
    function goToQuestion(index) {
        setCurrentQuestionIndex(index);
    }

    // Function to tick the timer (decrease by 1 second)
    function tickTimer() {
        if (timeRemaining > 0) {
            setTimeRemaining(timeRemaining - 1);
        }
    }

    // Function to complete the quiz and calculate score
    function completeQuiz() {
        // Count correct answers
        let correctCount = 0;
        for (let i = 0; i < questions.length; i++) {
            const question = questions[i];
            const userAnswer = answers[question.id];
            if (userAnswer === question.correctAnswer) {
                correctCount = correctCount + 1;
            }
        }
        setScore(correctCount);
        setIsCompleted(true);
    }

    // Function to reset quiz state
    function resetQuiz() {
        setCurrentQuiz(null);
        setQuestions([]);
        setCurrentQuestionIndex(0);
        setAnswers({});
        setScore(0);
        setTimeRemaining(0);
        setIsCompleted(false);
    }

    // Function to get quizzes by category
    function getQuizzesByCategory(category) {
        if (!category || category === 'all') {
            return quizzes;
        }
        // Filter quizzes by category
        const filteredQuizzes = [];
        for (let i = 0; i < quizzes.length; i++) {
            if (quizzes[i].category.toLowerCase() === category.toLowerCase()) {
                filteredQuizzes.push(quizzes[i]);
            }
        }
        return filteredQuizzes;
    }

    // Function to get quizzes by difficulty
    function getQuizzesByDifficulty(difficulty) {
        if (!difficulty || difficulty === 'all') {
            return quizzes;
        }
        // Filter quizzes by difficulty
        const filteredQuizzes = [];
        for (let i = 0; i < quizzes.length; i++) {
            if (quizzes[i].difficulty === difficulty) {
                filteredQuizzes.push(quizzes[i]);
            }
        }
        return filteredQuizzes;
    }

    // Create the value object to pass to provider
    const value = {
        // State values
        quizzes: quizzes,
        categories: categories,
        currentQuiz: currentQuiz,
        questions: questions,
        currentQuestionIndex: currentQuestionIndex,
        answers: answers,
        score: score,
        timeRemaining: timeRemaining,
        isCompleted: isCompleted,
        isLoading: isLoading,
        error: error,
        // Functions
        startQuiz: startQuiz,
        answerQuestion: answerQuestion,
        nextQuestion: nextQuestion,
        prevQuestion: prevQuestion,
        goToQuestion: goToQuestion,
        tickTimer: tickTimer,
        completeQuiz: completeQuiz,
        resetQuiz: resetQuiz,
        getQuizzesByCategory: getQuizzesByCategory,
        getQuizzesByDifficulty: getQuizzesByDifficulty
    };

    return (
        <QuizContext.Provider value={value}>
            {children}
        </QuizContext.Provider>
    );
}

// Custom hook to use the quiz context
function useQuiz() {
    const context = useContext(QuizContext);
    if (!context) {
        throw new Error('useQuiz must be used within a QuizProvider');
    }
    return context;
}

// Export the provider and hook
export { QuizProvider, useQuiz };
