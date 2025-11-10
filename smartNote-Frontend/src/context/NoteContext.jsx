// smartnotes-client/src/context/NoteContext.js
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [notes, setNotes] = useState([]); // Notes state
    const [loading, setLoading] = useState(true);

    // ✅ Check for token on component mount (user authentication)
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // For MVP: assume token is valid (no backend validation yet)
            setUser({ email: 'Logged In User' });
        }
        setLoading(false);
    }, []);

    // ✅ User Authentication Functions
    const login = async (email, password) => {
        try {
            const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            setUser(res.data);
        } catch (err) {
            console.error('Login failed:', err);
            throw err;
        }
    };

    const register = async (email, password) => {
        try {
            const res = await api.post('/auth/register', { email, password });
            localStorage.setItem('token', res.data.token);
            setUser(res.data);
        } catch (err) {
            console.error('Registration failed:', err);
            throw err;
        }
    };



    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setNotes([]);
    };

    // ✅ Fetch Notes (on login or refresh)
    const fetchNotes = useCallback(async () => {
        if (!user) return;
        try {
            const res = await api.get('/notes');
            setNotes(res.data);
            return res.data;
        } catch (err) {
            console.error('Failed to fetch notes:', err);
            if (err.response?.status === 401) logout(); // auto-logout if unauthorized
        }
    }, [user]);

    // ✅ Create a new note
    const createNote = async (noteData) => {
        try {
            const res = await api.post('/notes', noteData);
            setNotes((prevNotes) => [res.data, ...prevNotes]);
            return true;
        } catch (err) {
            console.error('Failed to create note:', err);
            return false;
        }
    };

    // Automatically fetch notes when user logs in
    useEffect(() => {
        if (user) fetchNotes();
    }, [user, fetchNotes]);



    // Note Deletion Function
    const deleteNote = async (id) => {
        try {
            await api.delete(`/notes/${id}`);
            // Optimistically update state: remove the note from the local array
            setNotes((prevNotes) => prevNotes.filter(note => note._id !== id));
            return true;
        } catch (err) {
            console.error('Failed to delete note:', err);
            return false;
        }
    };

    // Note Update Function
    const updateNote = async (id, updatedData) => {
        try {
            const res = await api.put(`/notes/${id}`, updatedData);
            // Update state: replace the old note object with the new one
            setNotes((prevNotes) => prevNotes.map(note => 
                note._id === id ? res.data : note
            ));
            return true;
        } catch (err) {
            console.error('Failed to update note:', err);
            return false;
        }
    };

    

    // Search Function
    const searchNotes = async (keyword) => {
        if (!keyword || keyword.trim() === '') {
            // If the search box is empty, revert to showing all notes
            fetchNotes();
            return;
        }
        
        try {
            // Call the new search endpoint
            const res = await api.get(`/notes/search?q=${keyword}`);
            setNotes(res.data); // Display search results
        } catch (err) {
            console.error('Search failed:', err);
        }
    };

    // ✅ Context value
    const value = {
        user,
        notes,
        loading,
        login,
        register,
        logout,
        fetchNotes,
        createNote,
        deleteNote, // NEW EXPORT
        updateNote, // NEW EXPORT
        searchNotes, // NEW EXPORTpo
    };


    return (
        <NoteContext.Provider value={value}>
            {children}
        </NoteContext.Provider>
    );
};

// ✅ Custom hook for accessing Note context
export const useNotes = () => useContext(NoteContext);
