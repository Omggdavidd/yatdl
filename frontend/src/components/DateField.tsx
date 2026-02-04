import React, { useState, useRef } from 'react';
import { updateNote } from '../services/noteService';
import { Note } from '../types/Note';

interface DateProps{
    noteIn: Note;
    dueDate: Date;
}

const DateField: React.FC<DateProps> = ({ noteIn, dueDate }) => {
  const [text, setText] = useState('');
  const textInput = useRef<any>();

  const handleEnter = async (event: any) => {
    if (event.key === 'Enter') {
      textInput.current.blur();
      if ( !isNaN(Date.parse(text))) {
        noteIn.due = new Date(Date.parse(text));
        await updateNote(noteIn);
        setText((noteIn.due).toString());
      } else {
        alert('invalid date format (yyyy-mm-dd required). changes not saved');
      }
    }
  };

  return (
    <input
      ref={textInput}
      type="text"
      defaultValue={dueDate.toString()}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={handleEnter}
    />
  );
};

export default DateField;
