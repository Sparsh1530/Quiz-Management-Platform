import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Auth Components
import Login from "./pages/Login";
import Register from "./pages/Register";

// Student Components
import StudentDashboard from "./pages/StudentDashboard";
import StudentQuizList from "./pages/StudentQuizList";
import QuizDetails from "./pages/QuizDetails";
import TakeQuiz from "./pages/TakeQuiz";
import QuizResult from "./pages/QuizResult";
import AnswerReview from "./pages/AnswerReview";
import AttemptHistory from "./pages/AttemptHistory";
import Leaderboard from "./pages/Leaderboard";

// Admin Components
import AdminDashboard from "./pages/AdminDashboard";
import AdminCategoryList from "./pages/AdminCategoryList";
import AdminQuizList from "./pages/AdminQuizList";
import AdminUserList from "./pages/AdminUserList";

function App() {
  return (
    <Router>
      <Routes>

        {/* ================= AUTH ROUTES ================= */}

        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />


        {/* ================= STUDENT ROUTES ================= */}

        <Route
          path="/student/dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/student/quizzes"
          element={<StudentQuizList />}
        />

        <Route
          path="/student/quiz-details/:quizId"
          element={<QuizDetails />}
        />

        <Route
          path="/student/quizzes/:quizId"
          element={<TakeQuiz />}
        />

        <Route
          path="/student/results/:attemptId"
          element={<QuizResult />}
        />

        <Route
          path="/student/attempts/:attemptId/review"
          element={<AnswerReview />}
        />

        <Route
          path="/student/history"
          element={<AttemptHistory />}
        />

        <Route
          path="/leaderboard"
          element={<Leaderboard />}
        />


        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/categories"
          element={<AdminCategoryList />}
        />

        <Route
          path="/admin/quizzes"
          element={<AdminQuizList />}
        />

        <Route
          path="/admin/users"
          element={<AdminUserList />}
        />

      </Routes>
    </Router>
  );
}

export default App;