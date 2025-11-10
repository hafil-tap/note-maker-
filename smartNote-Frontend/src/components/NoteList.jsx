// smartnotes-client/src/components/NoteList.js
import React from 'react';
import NoteCard from './NoteCard'; // Imports the component above

const NoteList = ({ notes }) => {
    if (notes.length === 0) {
        return <p>You have no notes yet. Start by creating one!</p>;
    }
    
    return (
        <div>
            {notes.map(note => (
                <NoteCard key={note._id} note={note} /> // Renders NoteCard for each item
            ))}
        </div>
    );
};

export default NoteList; // Exports the list component