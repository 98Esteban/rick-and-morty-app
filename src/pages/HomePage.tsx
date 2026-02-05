import React, { useState, useMemo } from 'react';
import { useQuery } from '@apollo/client';
import { GET_CHARACTERS } from '../graphql/queries';
import { CharacterList, Header, Pagination } from '../components';
import { useAppContext } from '../context/AppContext';
import { Character, CharacterFilter, CharacterTab, CharactersResponse, SortOrder } from '../types';

export function HomePage() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<CharacterFilter>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [characterTab, setCharacterTab] = useState<CharacterTab>('all');
  const { isFavorite } = useAppContext();

  const { loading, error, data } = useQuery<CharactersResponse>(GET_CHARACTERS, {
    variables: {
      page,
      filter: {
        name: searchQuery || filters.name || undefined,
        status: filters.status || undefined,
        species: filters.species || undefined,
        gender: filters.gender || undefined,
      },
    },
  });

  const sortedCharacters = useMemo(() => {
    if (!data?.characters?.results) return [];

    let characters = [...data.characters.results];

    // Filter by character tab (starred/others)
    if (characterTab === 'starred') {
      characters = characters.filter((char: Character) => isFavorite(char.id));
    } else if (characterTab === 'others') {
      characters = characters.filter((char: Character) => !isFavorite(char.id));
    }

    characters.sort((a: Character, b: Character) => {
      const comparison = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return characters;
  }, [data?.characters?.results, sortOrder, characterTab, isFavorite]);

  const handleFilterChange = (newFilters: CharacterFilter) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header
          showFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          searchQuery={searchQuery}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          characterTab={characterTab}
          onCharacterTabChange={setCharacterTab}
        />
        <div className="max-w-lg mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">😵</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Error loading characters</h3>
            <p className="text-sm text-gray-500">{error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        showFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        searchQuery={searchQuery}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        characterTab={characterTab}
        onCharacterTabChange={setCharacterTab}
      />

      <div className="max-w-lg mx-auto px-4 py-4">
        {/* Sort indicator */}
        <div className="flex flex-wrap items-center justify-between mb-3 gap-2">
          <span className="text-xs text-gray-400">
            Sorted: {sortOrder === 'asc' ? 'A → Z' : 'Z → A'}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setSortOrder('asc')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                sortOrder === 'asc'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              A–Z
            </button>
            <button
              onClick={() => setSortOrder('desc')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                sortOrder === 'desc'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              Z–A
            </button>
          </div>
        </div>

        <CharacterList characters={sortedCharacters} loading={loading} />

        {data?.characters?.info && (
          <Pagination
            pageInfo={data.characters.info}
            currentPage={page}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
}
