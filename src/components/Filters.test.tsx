import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Filters } from './Filters';
import { CharacterFilter, SortOrder } from '../types';

describe('Filters', () => {
  const mockFilters: CharacterFilter = {};
  const mockOnFilterChange = jest.fn();
  const mockOnSortChange = jest.fn();
  const mockSortOrder: SortOrder = 'asc';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders search input', () => {
    render(
      <Filters
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        sortOrder={mockSortOrder}
        onSortChange={mockOnSortChange}
      />
    );
    expect(screen.getByPlaceholderText('Search characters...')).toBeInTheDocument();
  });

  it('renders status filter', () => {
    render(
      <Filters
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        sortOrder={mockSortOrder}
        onSortChange={mockOnSortChange}
      />
    );
    expect(screen.getByText('Status')).toBeInTheDocument();
    const comboboxes = screen.getAllByRole('combobox');
    expect(comboboxes.length).toBeGreaterThanOrEqual(2);
  });

  it('renders sort buttons', () => {
    render(
      <Filters
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        sortOrder={mockSortOrder}
        onSortChange={mockOnSortChange}
      />
    );
    expect(screen.getByText('A → Z')).toBeInTheDocument();
    expect(screen.getByText('Z → A')).toBeInTheDocument();
  });

  it('calls onFilterChange when typing in search', () => {
    render(
      <Filters
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        sortOrder={mockSortOrder}
        onSortChange={mockOnSortChange}
      />
    );
    const searchInput = screen.getByPlaceholderText('Search characters...');
    fireEvent.change(searchInput, { target: { value: 'Rick' } });
    expect(mockOnFilterChange).toHaveBeenCalledWith({ name: 'Rick' });
  });

  it('calls onSortChange when clicking sort button', () => {
    render(
      <Filters
        filters={mockFilters}
        onFilterChange={mockOnFilterChange}
        sortOrder={mockSortOrder}
        onSortChange={mockOnSortChange}
      />
    );
    const descButton = screen.getByText('Z → A');
    fireEvent.click(descButton);
    expect(mockOnSortChange).toHaveBeenCalledWith('desc');
  });

  it('shows clear filters button when filters are applied', () => {
    render(
      <Filters
        filters={{ name: 'Rick' }}
        onFilterChange={mockOnFilterChange}
        sortOrder={mockSortOrder}
        onSortChange={mockOnSortChange}
      />
    );
    expect(screen.getByText('Clear filters')).toBeInTheDocument();
  });

  it('clears filters when clicking clear button', () => {
    render(
      <Filters
        filters={{ name: 'Rick' }}
        onFilterChange={mockOnFilterChange}
        sortOrder={mockSortOrder}
        onSortChange={mockOnSortChange}
      />
    );
    const clearButton = screen.getByText('Clear filters');
    fireEvent.click(clearButton);
    expect(mockOnFilterChange).toHaveBeenCalledWith({
      name: '',
      status: '',
      species: '',
      gender: '',
    });
  });
});
