import React from 'react';
import AddNote from './components/AddNote';
import NoteList from './components/NoteList';
import Instructions from './components/Instructions';
import DisplayDate from './components/DisplayDate';
import StatusFilter from './components/StatusFilter';
import SortOptions from './components/SortOptions';

const App: React.FC = () => {
  const [refresh, setRefresh] = React.useState(0);
  const [statusFilter, setStatusFilter] = React.useState<number | 'all'>('all');
  const [sortBy, setSortBy] = React.useState<string>('');
  const [sortOrder, setSortOrder] = React.useState<string>('asc');


  const handleNoteAdd = () => {
    setRefresh((prev) => prev + 1);
  };

  const handleFilterChange = (filter: number | 'all') => {
    setStatusFilter(filter);
  };

  const handleSortChange = (newSortBy: string, newOrder: string) => {
    setSortBy(newSortBy);
    setSortOrder(newOrder);
  };
  return (
    <div className="App">
      <Instructions />
      <h1>TODO Notes Application</h1>
      <AddNote onNoteAdd={handleNoteAdd} />
      <DisplayDate />
      <StatusFilter currentFilter={statusFilter} onFilterChange={handleFilterChange} />
      <SortOptions sortBy={sortBy} order={sortOrder} onSortChange={handleSortChange} />
      <NoteList refreshPrompt={refresh} statusFilter={statusFilter}
        sortBy={sortBy} sortOrder={sortOrder} />
    </div>
  );
};


// const App: React.FC = () => {
//   return (
//     <div className="App">
//       <h1>TODO Notes Application</h1>
//     </div>
//   );
// };

export default App;
