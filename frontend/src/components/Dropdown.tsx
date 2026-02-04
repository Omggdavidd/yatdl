import React, { useState } from 'react';
import { updateNote } from '../services/noteService';
import { Note } from '../types/Note';

enum statEnum {
  'not started',
  'in progress',
  'done'
}

interface DropdownProps {
    noteIn: Note;
    stat: number;
}


const Dropdown: React.FC<DropdownProps> = ({ noteIn, stat }) => {
  const [selected, setSelected] = useState<{
    label: string;
    num: number;
  }>({ label: statEnum[stat], num: stat });

  const [isOpen, setIsOpen] = useState(false);

  const options = [
    { label: 'not started', num: 0 },
    { label: 'in progress', num: 1 },
    { label: 'done', num: 2 },
  ];

  const handleSelect = async (option: { label: string; num: number }) => {
    setSelected(option);
    setIsOpen(false);
    try {
      noteIn.stat = option.num;
      await updateNote(noteIn);
    } catch {
      console.error('update error');
    }
  };

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected.label}
      </button>

      {isOpen && (
        <div>
          {options.map((option) => (
            <button
              key={option.label}
              onClick={() => handleSelect(option)}

            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
