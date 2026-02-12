// CustomQuizContext.jsx - Manages custom quiz state for user-created quizzes
import { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const CustomQuizContext = createContext();

// Function to generate a random 6-character code
function generateQuizCode() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        code = code + characters.charAt(randomIndex);
    }
    return code;
}

// Function to load data from localStorage
function loadFromStorage(key, defaultValue) {
    try {
        const stored = localStorage.getItem(key);
        if (stored) {
            return JSON.parse(stored);
        } else {
            return defaultValue;
        }
    } catch (error) {
        console.error('Error loading from storage:', error);
        return defaultValue;
    }
}

// Function to save data to localStorage
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
    }
}

// CustomQuizProvider component
function CustomQuizProvider({ children }) {
    // Load initial quizzes from localStorage
    const [customQuizzes, setCustomQuizzes] = useState(function () {
        return loadFromStorage('customQuizzes', []);
    });
    const [currentCustomQuiz, setCurrentCustomQuiz] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeRemaining, setTimeRemaining] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);
    const [guestName, setGuestName] = useState('');
    const [quizResult, setQuizResult] = useState(null);

    // Save quizzes to localStorage whenever they change
    useEffect(function () {
        saveToStorage('customQuizzes', customQuizzes);
    }, [customQuizzes]);

    // Function to create a new quiz
    function createQuiz(quizData, creatorId, creatorName) {
        // Generate a unique code
        let code = generateQuizCode();

        // Make sure the code is unique
        let codeExists = true;
        while (codeExists) {
            codeExists = false;
            for (let i = 0; i < customQuizzes.length; i++) {
                if (customQuizzes[i].code === code) {
                    codeExists = true;
                    code = generateQuizCode();
                    break;
                }
            }
        }

        // Create the new quiz object
        const newQuiz = {
            code: code,
            title: quizData.title,
            description: quizData.description,
            duration: quizData.duration || 10,
            questions: quizData.questions,
            creatorId: creatorId,
            creatorName: creatorName,
            createdAt: new Date().toISOString(),
            participants: []
        };

        // Add the quiz to the list
        const updatedQuizzes = [];
        for (let i = 0; i < customQuizzes.length; i++) {
            updatedQuizzes.push(customQuizzes[i]);
        }
        updatedQuizzes.push(newQuiz);
        setCustomQuizzes(updatedQuizzes);

        return code;
    }

    // Function to find a quiz by its code
    function getQuizByCode(code) {
        const upperCode = code.toUpperCase();
        for (let i = 0; i < customQuizzes.length; i++) {
            if (customQuizzes[i].code.toUpperCase() === upperCode) {
                return customQuizzes[i];
            }
        }
        return null;
    }

    // Function to start a custom quiz
    function startCustomQuiz(code) {
        const quiz = getQuizByCode(code);
        if (quiz) {
            setCurrentCustomQuiz(quiz);
            setCurrentQuestionIndex(0);
            setAnswers({});
            setTimeRemaining(quiz.duration * 60);
            setIsCompleted(false);
            setQuizResult(null);
            return true;
        }
        return false;
    }

    // Function to save an answer
    function answerQuestion(questionIndex, answerIndex) {
        const newAnswers = {};
        // Copy existing answers
        for (let key in answers) {
            newAnswers[key] = answers[key];
        }
        // Add new answer
        newAnswers[questionIndex] = answerIndex;
        setAnswers(newAnswers);
    }

    // Function to go to next question
    function nextQuestion() {
        if (currentCustomQuiz) {
            const maxIndex = currentCustomQuiz.questions.length - 1;
            if (currentQuestionIndex < maxIndex) {
                setCurrentQuestionIndex(currentQuestionIndex + 1);
            }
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
        if (currentCustomQuiz) {
            if (index >= 0 && index < currentCustomQuiz.questions.length) {
                setCurrentQuestionIndex(index);
            }
        }
    }

    // Function to tick the timer
    function tickTimer() {
        if (timeRemaining > 0) {
            setTimeRemaining(timeRemaining - 1);
        }
    }

    // Function to submit the quiz and calculate score
    function submitQuiz(participantId, participantName, timeTaken) {
        if (!currentCustomQuiz) {
            return null;
        }

        // Count correct answers
        let correctCount = 0;
        for (let i = 0; i < currentCustomQuiz.questions.length; i++) {
            const question = currentCustomQuiz.questions[i];
            const userAnswer = answers[i];
            if (userAnswer === question.correctAnswer) {
                correctCount = correctCount + 1;
            }
        }

        const totalQuestions = currentCustomQuiz.questions.length;
        const percentage = Math.round((correctCount / totalQuestions) * 100);

        // Calculate time taken if not provided
        let actualTimeTaken = timeTaken;
        if (!actualTimeTaken) {
            actualTimeTaken = currentCustomQuiz.duration * 60 - timeRemaining;
        }

        // Create result object
        const result = {
            participantId: participantId,
            participantName: participantName,
            score: correctCount,
            totalQuestions: totalQuestions,
            percentage: percentage,
            timeTaken: actualTimeTaken,
            completedAt: new Date().toISOString()
        };

        // Update the quiz with new participant
        const updatedQuizzes = [];
        for (let i = 0; i < customQuizzes.length; i++) {
            const quiz = customQuizzes[i];
            if (quiz.code === currentCustomQuiz.code) {
                // Create updated quiz with new participant
                const updatedParticipants = [];
                for (let j = 0; j < quiz.participants.length; j++) {
                    updatedParticipants.push(quiz.participants[j]);
                }
                updatedParticipants.push(result);

                const updatedQuiz = {
                    code: quiz.code,
                    title: quiz.title,
                    description: quiz.description,
                    duration: quiz.duration,
                    questions: quiz.questions,
                    creatorId: quiz.creatorId,
                    creatorName: quiz.creatorName,
                    createdAt: quiz.createdAt,
                    participants: updatedParticipants
                };
                updatedQuizzes.push(updatedQuiz);
            } else {
                updatedQuizzes.push(quiz);
            }
        }
        setCustomQuizzes(updatedQuizzes);

        setQuizResult(result);
        setIsCompleted(true);

        return result;
    }

    // Function to get leaderboard for a quiz
    function getLeaderboard(code) {
        const quiz = getQuizByCode(code);
        if (!quiz) {
            return [];
        }

        // Copy participants array
        const participants = [];
        for (let i = 0; i < quiz.participants.length; i++) {
            participants.push(quiz.participants[i]);
        }

        // Sort by score (highest first), then by time (lowest first)
        for (let i = 0; i < participants.length - 1; i++) {
            for (let j = 0; j < participants.length - 1 - i; j++) {
                let shouldSwap = false;

                // Compare scores first
                if (participants[j + 1].score > participants[j].score) {
                    shouldSwap = true;
                }
                // If scores are equal, compare time
                else if (participants[j + 1].score === participants[j].score) {
                    if (participants[j + 1].timeTaken < participants[j].timeTaken) {
                        shouldSwap = true;
                    }
                }

                if (shouldSwap) {
                    const temp = participants[j];
                    participants[j] = participants[j + 1];
                    participants[j + 1] = temp;
                }
            }
        }

        return participants;
    }

    // Function to get quizzes created by a specific user
    function getMyQuizzes(userId) {
        const myQuizzes = [];
        for (let i = 0; i < customQuizzes.length; i++) {
            if (customQuizzes[i].creatorId === userId) {
                myQuizzes.push(customQuizzes[i]);
            }
        }
        return myQuizzes;
    }

    // Function to reset current quiz state
    function resetCustomQuiz() {
        setCurrentCustomQuiz(null);
        setCurrentQuestionIndex(0);
        setAnswers({});
        setTimeRemaining(0);
        setIsCompleted(false);
        setQuizResult(null);
    }

    // Create the value object
    const value = {
        // State
        customQuizzes: customQuizzes,
        currentCustomQuiz: currentCustomQuiz,
        currentQuestionIndex: currentQuestionIndex,
        answers: answers,
        timeRemaining: timeRemaining,
        isCompleted: isCompleted,
        guestName: guestName,
        quizResult: quizResult,
        // Functions
        createQuiz: createQuiz,
        getQuizByCode: getQuizByCode,
        startCustomQuiz: startCustomQuiz,
        answerQuestion: answerQuestion,
        nextQuestion: nextQuestion,
        prevQuestion: prevQuestion,
        goToQuestion: goToQuestion,
        tickTimer: tickTimer,
        submitQuiz: submitQuiz,
        getLeaderboard: getLeaderboard,
        getMyQuizzes: getMyQuizzes,
        resetCustomQuiz: resetCustomQuiz,
        setGuestName: setGuestName
    };

    return (
        <CustomQuizContext.Provider value={value}>
            {children}
        </CustomQuizContext.Provider>
    );
}

// Custom hook to use the custom quiz context
function useCustomQuiz() {
    const context = useContext(CustomQuizContext);
    if (!context) {
        throw new Error('useCustomQuiz must be used within a CustomQuizProvider');
    }
    return context;
}

// Export the provider and hook
export { CustomQuizProvider, useCustomQuiz };
