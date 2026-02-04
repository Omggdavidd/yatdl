import React from 'react';

interface SortOptionsProps {
  sortBy: string;
  order: string;
  onSortChange: (sortBy: string, order: string) => void;
}

const SortOptions: React.FC<SortOptionsProps> = ({ sortBy, order, onSortChange }) => {
  return (
    <div>
      <select value={sortBy} onChange={(e) => onSortChange(e.target.value, order)}>
        <option value="">No Sort</option>
        <option value="due">Sort by Due Date</option>
      </select>
      <select value={order} onChange={(e) => onSortChange(sortBy, e.target.value)}>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>
    </div>
  );
};

export default SortOptions;
