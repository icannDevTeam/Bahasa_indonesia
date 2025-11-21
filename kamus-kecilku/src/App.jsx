import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { auth } from './firebase';

// Pages
import Home from './pages/Home';
import TeacherLogin from './pages/TeacherLogin';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentLogin from './pages/StudentLogin';
import StudentListSelection from './pages/StudentListSelection';
import LearningInterface from './pages/LearningInterface';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to get teacher session from localStorage first
    const teacherSession = localStorage.getItem('teacherSession');
    if (teacherSession) {
      setUser(JSON.parse(teacherSession));
      setLoading(false);
      return;
    }
    // Otherwise, check Firebase Auth session (for students, etc.)
    const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser ?? null);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/teacher/login" element={<TeacherLogin />} />
        <Route 
          path="/teacher/dashboard" 
          element={user ? <TeacherDashboard user={user} /> : <Navigate to="/teacher/login" />} 
        />
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/select-list" element={<StudentListSelection />} />
        <Route path="/student/learn/:listId" element={<LearningInterface />} />
      </Routes>
    </Router>
  );
}

export default App;
