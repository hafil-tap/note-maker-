// smartnotes-client/src/components/SearchForm.js
import React, { useState } from 'react';
import { useNotes } from '../context/NoteContext';

const SearchForm = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { searchNotes, fetchNotes } = useNotes();

    const handleSearchChange = (e) => {
        const query = e.target.value;
        setSearchTerm(query);
        
        // --- Immediate Search Logic for MVP ---
        if (query.length > 2) { // Only search after 3 characters
            searchNotes(query);
        } else if (query.length === 0) {
            fetchNotes(); // Fetch all notes if the search box is cleared
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        searchNotes(searchTerm);
    };

    return (
        <form onSubmit={handleFormSubmit} style={{ marginBottom: '20px' }}>
            <input 
                type="text" 
                placeholder="Search notes, tags, or code snippets..." 
                value={searchTerm} 
                onChange={handleSearchChange}
                style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
        </form>
    );
};

export default SearchForm;