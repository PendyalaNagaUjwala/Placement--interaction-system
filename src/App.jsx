import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import StudentHome from './pages/StudentHome';
import EmployerHome from './pages/EmployerHome';
import OfficerHome from './pages/OfficerHome';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import NavBar from './components/NavBar';

import './App.css'; // Import your styling

function App() {
  return (
    <Router>
      <AuthProvider>
        <NavBar />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/student" element={<ProtectedRoute><StudentHome /></ProtectedRoute>} />
        <Route path="/employer" element={<ProtectedRoute><EmployerHome /></ProtectedRoute>} />
        <Route path="/officer" element={<ProtectedRoute><OfficerHome /></ProtectedRoute>} />
      </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;