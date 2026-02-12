// App.jsx - Main Application Component
// This is the root component that sets up routing and context providers

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { QuizProvider } from './context/QuizContext';
import { CustomQuizProvider } from './context/CustomQuizContext';

// Layout component - wraps pages with header and footer
import Layout from './components/layout/Layout';

// Page components
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Quiz from './pages/Quiz';
import Results from './pages/Results';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import CreateQuiz from './pages/CreateQuiz';
import JoinQuiz from './pages/JoinQuiz';
import CustomQuiz from './pages/CustomQuiz';
import CustomQuizResults from './pages/CustomQuizResults';
import AddQuestion from './pages/AddQuestion';

// Protected Route component - redirects to login if not authenticated
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    // ThemeProvider - handles dark/light mode
    <ThemeProvider>
      {/* AuthProvider - handles user authentication */}
      <AuthProvider>
        {/* QuizProvider - manages quiz state and data */}
        <QuizProvider>
          {/* CustomQuizProvider - manages custom quiz creation and participation */}
          <CustomQuizProvider>
            {/* Router - enables navigation between pages */}
            <Router>
              <Routes>
                {/* 
                                    Public routes with layout (header and footer)
                                    These pages can be accessed by anyone
                                */}
                <Route element={<Layout />}>
                  <Route path="/" element={<Landing />} />
                  <Route path="/leaderboard" element={<Leaderboard />} />
                  <Route path="/join-quiz" element={<JoinQuiz />} />
                  <Route path="/custom-quiz/:code" element={<CustomQuiz />} />
                  <Route path="/custom-quiz-results/:code" element={<CustomQuizResults />} />
                </Route>

                {/* 
                                    Auth routes - no layout (no header/footer)
                                    Login and signup pages have their own design
                                */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* 
                                    Protected routes with layout
                                    These pages require the user to be logged in
                                    ProtectedRoute redirects to login if not authenticated
                                */}
                <Route element={<Layout />}>
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/quiz/:id"
                    element={
                      <ProtectedRoute>
                        <Quiz />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/results/:id"
                    element={
                      <ProtectedRoute>
                        <Results />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/create-quiz"
                    element={
                      <ProtectedRoute>
                        <CreateQuiz />
                      </ProtectedRoute>
                    }
                  />
                </Route>
                {/* <Route path="/add-question" element={<AddQuestion />} /> */}
                <Route
  path="/add-question"
  element={
    <ProtectedRoute>
      <AddQuestion />
    </ProtectedRoute>
  }
/>



                {/* 
                                    404 catch-all route
                                    Any unknown URL will show the landing page
                                */}
                <Route path="*" element={<Landing />} />
              </Routes>
            </Router>
          </CustomQuizProvider>
        </QuizProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
