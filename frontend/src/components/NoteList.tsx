import React, { useEffect, useState } from 'react';
import { getAllNotes } from '../services/noteService';
import { Note } from '../types/Note';
import Dropdown from './Dropdown';
import DateField from './DateField';

interface NoteListProps {
  refreshPrompt: number;
  statusFilter: number | 'all';
  sortBy: string;
  sortOrder: string;
}

const NoteList: React.FC<NoteListProps> = ({ refreshPrompt, statusFilter, sortBy, sortOrder }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const notes = await getAllNotes(sortBy, sortOrder);
        console.log('Fetched notes:', notes);
        setNotes(notes);
      } catch (err) {
        console.error('Error fetching notes:', err);
        setError('Failed to fetch notes');
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, [refreshPrompt, sortBy, sortOrder]);

  const filteredNotes = statusFilter === 'all' ? notes : notes.filter((note) => note.stat === statusFilter);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>All Notes</h2>
      <ul>
        {filteredNotes.map((note) => (
          <div style={noteStyle} key={note.id}>
            <li>
              <p>{note.text}</p>
              <Dropdown noteIn = {note} stat = {note.stat} />
              <DateField noteIn = {note} dueDate = {note.due}/>
            </li>
          </div>
        ))}
      </ul>
    </div>
  );
};

const noteStyle: React.CSSProperties = {
  backgroundColor: '#ebf3f6',
};

export default NoteList;
