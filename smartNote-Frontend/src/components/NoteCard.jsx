// smartnotes-client/src/components/NoteCard.js (FINAL MODIFIED VERSION)
import React, { useState } from 'react';
import { useNotes } from '../context/NoteContext';
import NoteForm from './NoteForm';
import { formatDate } from '../utils/formatDate'; // Import the new utility

const NoteCard = ({ note }) => {
    const [isEditing, setIsEditing] = useState(false);
    const { deleteNote } = useNotes();
    
    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            deleteNote(note._id);
        }
    };
    
    if (isEditing) {
        return (
            <div style={{ padding: '15px', border: '2px solid #007bff', borderRadius: '8px', marginBottom: '15px' }}>
                <NoteForm 
                    isEditing={true} 
                    initialData={note} 
                    onComplete={() => setIsEditing(false)} // Close form on success
                />
            </div>
        );
    }

    return (
        <div style={{ 
            border: '1px solid #ddd', 
            padding: '15px', 
            marginBottom: '15px', 
            borderRadius: '8px', 
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)', // Added subtle shadow
            backgroundColor: 'white' 
        }}>
            {/* Title and Content */}
            <h4 style={{ margin: '0 0 5px 0', color: '#333' }}>{note.title}</h4>
            <p style={{ margin: '0 0 10px 0', color: '#555', fontSize: '14px' }}>
                {note.content.substring(0, 150)}{note.content.length > 150 ? '...' : ''}
            </p>
            
            {/* Action/Metadata Section */}
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                fontSize: '12px', 
                color: '#777', 
                paddingTop: '10px', 
                borderTop: '1px solid #eee' // Separator line
            }}>
                
                {/* Left Side: Date and Tags */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {/* Display Formatted Date */}
                    <span>Last Updated: **{formatDate(note.updatedAt)}**</span>
                    <small>Tags: {note.tags.join(', ')}</small>
                </div>

                {/* Right Side: Document Link and Buttons */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    
                    {/* Visual Cue for Document Link */}
                    {note.documentUrl && (
                        <a href={note.documentUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }}>
                            🔗 Document
                        </a>
                    )}

                    {/* Action Buttons */}
                    <button 
                        onClick={() => setIsEditing(true)} 
                        style={{ background: '#007bff', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                        Edit
                    </button>
                    <button 
                        onClick={handleDelete} 
                        style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NoteCard;