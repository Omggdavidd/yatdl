import React from 'react';

interface StatusFilterProps {
  currentFilter: number | 'all';
  onFilterChange: (filter: number | 'all') => void;
}

const StatusFilter: React.FC<StatusFilterProps> = ({ currentFilter, onFilterChange }) => {
  return (
    <div className="status-filter">
      <label htmlFor="status-filter-select">Filter by status:</label>
      <select
        id="status-filter-select"
        value={currentFilter}
        onChange={(e) => {
          const value = e.target.value;
          onFilterChange(value === 'all' ? 'all' : parseInt(value));
        }}
        className="status-filter-select"
      >
        <option value="all">All Tasks</option>
        <option value="0">Not Started</option>
        <option value="1">In Progress</option>
        <option value="2">Done</option>
      </select>
    </div>
  );
};

export default StatusFilter;
