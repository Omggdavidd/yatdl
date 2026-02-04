import React, { useState } from 'react';
import { addNote } from '../services/noteService';
import { Note } from '../types/Note';

interface AddNoteProps {
  onNoteAdd: () => void;
}


const AddNote: React.FC<AddNoteProps> = ({ onNoteAdd }) => {
  const [text, setText] = useState('');
  const [stat, setStat] = useState(0);
  const [due, setDue] = useState(new Date());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newNote: Omit<Note, 'id'> = { text, stat, due };
      await addNote(newNote);
      setText('');
      setStat(0);
      setDue(new Date());
      onNoteAdd();
    } catch {
      console.error('Error');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>hi</label>
        <textarea value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      <button type="submit">Add Note</button>
    </form>
  );
};

export default AddNote;
