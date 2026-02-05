import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from './Header';
import { AppProvider } from '../context/AppContext';

const renderWithProviders = (ui: React.ReactElement, { route = '/' } = {}) => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>
  );
};

describe('Header', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders app title on home page', () => {
    renderWithProviders(<Header />);
    expect(screen.getByText('Rick and Morty list')).toBeInTheDocument();
  });

  it('renders search input when showFilters is true', () => {
    renderWithProviders(
      <Header
        showFilters
        filters={{}}
        onFilterChange={() => {}}
        onSearch={() => {}}
        searchQuery=""
      />
    );
    expect(screen.getByPlaceholderText('Search or filter results')).toBeInTheDocument();
  });

  it('renders favorites link on home', () => {
    renderWithProviders(<Header />);
    const favoritesLink = screen.getByRole('link');
    expect(favoritesLink).toHaveAttribute('href', '/favorites');
  });

  it('shows favorites count when there are favorites', () => {
    localStorage.setItem(
      'rick-and-morty-app-state',
      JSON.stringify({
        favorites: ['1', '2'],
        deletedCharacters: [],
        comments: {},
      })
    );
    renderWithProviders(<Header />);
    expect(screen.getByText('2')).toBeInTheDocument();
  });
});
