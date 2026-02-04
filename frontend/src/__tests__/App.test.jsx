import { render, screen, fireEvent } from '@testing-library/react';
import DisplayDate from '../components/DisplayDate';
import StatusFilter from '../components/StatusFilter';
import SortOptions from '../components/SortOptions';
import * as noteService from '../services/noteService';

describe('Isolated frontend component tests', () => {
  test('DisplayDate shows today', () => {
    render(<DisplayDate />);
  const today = new Date().toLocaleDateString();
  expect(screen.getByText(today)).toBeTruthy();
  });

  test('StatusFilter calls onFilterChange with numeric value', () => {
    const onFilterChange = jest.fn();
    render(<StatusFilter currentFilter={'all'} onFilterChange={onFilterChange} />);

    const select = screen.getByLabelText(/Filter by status/i);
    fireEvent.change(select, { target: { value: '1' } });

    expect(onFilterChange).toHaveBeenCalledWith(1);
  });

  test('SortOptions calls onSortChange for sortBy and order', () => {
    const onSortChange = jest.fn();
    render(<SortOptions sortBy={''} order={'asc'} onSortChange={onSortChange} />);

    const [sortBySelect, orderSelect] = screen.getAllByRole('combobox');

    // change sortBy
    fireEvent.change(sortBySelect, { target: { value: 'due' } });
    expect(onSortChange).toHaveBeenCalledWith('due', 'asc');

    // change order
    fireEvent.change(orderSelect, { target: { value: 'desc' } });
    expect(onSortChange).toHaveBeenCalledWith('', 'desc');
  });

  test('noteService.getAllNotes fetches and returns data', async () => {
    const mockNotes = [{ id: 1, text: 'Service note', stat: 0, due: new Date() }];
    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockNotes,
    });

    const notes = await noteService.getAllNotes('', 'asc');
    expect(fetchSpy).toHaveBeenCalled();
    expect(notes).toEqual(mockNotes);

    fetchSpy.mockRestore();
  });
});
