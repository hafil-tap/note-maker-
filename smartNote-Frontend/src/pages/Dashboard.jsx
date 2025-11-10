// smartnotes-client/src/pages/Dashboard.js (FINAL MODIFIED VERSION for Day 6)
import React from 'react';
import { useNotes } from '../context/NoteContext';
import NoteList from '../components/NoteList';
import NoteForm from '../components/NoteForm'; 
import SearchForm from '../components/SearchForm'; 

const Dashboard = () => {
    const { user, notes, loading, logout } = useNotes();

    if (loading) return <div>Loading dashboard...</div>;
    if (!user) return <div>Access Denied.</div>; 

    return (
        // 1. Full-page container with light background
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7f9' }}>
            
            {/* 2. Sidebar/Header area - Clean, dark styling, sticky position */}
            <div style={{ 
                width: '250px', 
                background: '#343a40', 
                color: 'white', 
                padding: '20px', 
                display: 'flex', 
                flexDirection: 'column', 
                height: '100vh', 
                position: 'sticky', 
                top: 0 
            }}>
                <h2 style={{ borderBottom: '1px solid #495057', paddingBottom: '15px' }}>SmartNotes AI</h2>
                <p style={{ marginTop: '20px' }}>Welcome, **{user.email || 'User'}**!</p>
                
                {/* Logout Button pushed to the bottom */}
                <button 
                    onClick={logout} 
                    style={{ marginTop: 'auto', padding: '10px', background: '#dc3545', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>
                    Logout
                </button>
            </div>

            {/* 3. Main Content Area - Centered and constrained */}
            <div style={{ flex: 1, padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
                
                {/* Search Bar */}
                <SearchForm />
                
                {/* Create Note Section (Replaced 'Quick Note' header) */}
                <h3 style={{ borderBottom: '2px solid #007bff', paddingBottom: '10px', marginBottom: '20px' }}>
                    ✍️ Create a New Note
                </h3>
                <NoteForm isEditing={false} />

                {/* Notes List Section */}
                <h3 style={{ marginTop: '40px', borderBottom: '2px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>
                    🗂️ Your Notes ({notes.length} displayed)
                </h3>
                <NoteList notes={notes} />
            </div>
        </div>
    );
};

export default Dashboard;