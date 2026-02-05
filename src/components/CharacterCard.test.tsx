import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CharacterCard } from './CharacterCard';
import { AppProvider } from '../context/AppContext';
import { Character } from '../types';

const mockCharacter: Character = {
  id: '1',
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)' },
  location: { name: 'Citadel of Ricks' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [],
  created: '2017-11-04T18:48:46.250Z',
};

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <MemoryRouter>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>
  );
};

describe('CharacterCard', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders character name', () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('renders character species', () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);
    expect(screen.getByText('Human')).toBeInTheDocument();
  });

  it('renders character image', () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);
    const img = screen.getByAltText('Rick Sanchez');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', mockCharacter.image);
  });

  it('toggles favorite when clicking favorite button', () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);
    const favoriteButton = screen.getByLabelText('Add to favorites');
    fireEvent.click(favoriteButton);
    expect(screen.getByLabelText('Remove from favorites')).toBeInTheDocument();
  });

  it('links to character detail page', () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/character/1');
  });
});
