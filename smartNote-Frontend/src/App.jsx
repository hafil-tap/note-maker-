// smartnotes-client/src/App.js (Modified)
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { NoteProvider, useNotes } from './context/NoteContext.jsx';
import LoginPage from './pages/LoginPage.jsx';
import Dashboard from './pages/Dashboard.jsx'; // Will be created on Day 2

// Component to protect authenticated routes
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useNotes();
    if (loading) return <div>Loading...</div>;
    return user ? children : <Navigate to="/" replace />;
};

function AppRoutes() {
    return (
        <Router>
            <Routes>
                {/* Login Page is the default route */}
                <Route path="/" element={<LoginPage />} />

                {/* Protected Dashboard Route */}
                <Route path="/dashboard" element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                } />

                {/* Catch-all for 404 */}
                <Route path="*" element={<div>404 Not Found</div>} />
            </Routes>
        </Router>
    );
}

function App() {
    return (
        <NoteProvider>
            <AppRoutes />
        </NoteProvider>
    );
}

export default App;