import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import TodayPage from './pages/TodayPage';
import StudyPage from './pages/StudyPage';
import PacksPage from './pages/PacksPage';
import PlanPage from './pages/PlanPage';
import ReadingPage from './pages/ReadingPage';
import NotebookPage from './pages/NotebookPage';
import WordsPage from './pages/WordsPage';
import ExamPage from './pages/ExamPage';

function PrivateRoute({ children }) {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<TodayPage />} />
        <Route path="plan" element={<PlanPage />} />
        <Route path="reading/:id" element={<ReadingPage />} />
        <Route path="learn" element={<StudyPage mode="learn" />} />
        <Route path="review" element={<StudyPage mode="review" />} />
        <Route path="packs" element={<PacksPage />} />
        <Route path="words" element={<WordsPage />} />
        <Route path="exam" element={<ExamPage />} />
        <Route path="notebook" element={<NotebookPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
