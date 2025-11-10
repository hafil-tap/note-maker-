// smartnotes-client/src/components/NoteForm.js
import React, { useState } from 'react';
import { useNotes } from '../context/NoteContext';

const NoteForm = ({ isEditing = false, initialData = {}, onComplete }) => {
    const [title, setTitle] = useState(initialData.title || '');
    const [content, setContent] = useState(initialData.content || '');
    const [tags, setTags] = useState((initialData.tags || []).join(', '));
    const [documentUrl, setDocumentUrl] = useState(initialData.documentUrl || ''); // NEW STATE
    const { createNote, updateNote } = useNotes(); // Use updateNote
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const tagsArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag);
     
        //const success = await createNote({ title, content, tags: tagsArray }); // Only handles creation for Day 2
        const notePayload = { title, content, tags: tagsArray ,documentUrl};
        let success;

        if (isEditing) {
            // CALL UPDATE LOGIC
            success = await updateNote(initialData._id, notePayload);
        } else {
            // CALL CREATE LOGIC
            success = await createNote(notePayload);
        }

       if (success) {
            if (!isEditing) {
                // Clear form only after successful creation
                setTitle('');
                setContent('');
                setTags('');
                setDocumentUrl('');
            }
            
            // Call the optional onComplete function (e.g., to close a modal/form)
            if (onComplete) {
                onComplete();
            }
        }
        
        setIsSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
            <input 
                type="text" 
                placeholder="Title" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                required 
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
            <textarea
                placeholder="Write your notes here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows="4"
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            ></textarea>
            <input 
                type="text" 
                placeholder="Tags (comma separated: code, meeting, bug)" 
                value={tags} 
                onChange={(e) => setTags(e.target.value)} 
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
            <button type="submit" disabled={isSubmitting}>
               {isSubmitting ? 'Processing...' : (isEditing ? 'Save Changes' : 'Save Note')}
            </button>
        </form>
    );
};

export default NoteForm;