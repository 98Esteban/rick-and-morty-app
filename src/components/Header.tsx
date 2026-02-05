import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { FilterModal } from './FilterModal';
import { CharacterFilter, CharacterTab, SortOrder } from '../types';

interface HeaderProps {
  showFilters?: boolean;
  filters?: CharacterFilter;
  onFilterChange?: (filters: CharacterFilter) => void;
  onSearch?: (query: string) => void;
  searchQuery?: string;
  sortOrder?: SortOrder;
  onSortChange?: (order: SortOrder) => void;
  characterTab?: CharacterTab;
  onCharacterTabChange?: (tab: CharacterTab) => void;
}

export function Header({
  showFilters = false,
  filters,
  onFilterChange,
  onSearch,
  searchQuery = '',
  sortOrder = 'asc',
  onSortChange,
  characterTab = 'all',
  onCharacterTabChange,
}: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = useAppContext();
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const favoriteCount = state.favorites.length;

  const isHome = location.pathname === '/';
  const isDetail = location.pathname.startsWith('/character/');

  const activeFiltersCount = filters
    ? [filters.status, filters.species, filters.gender].filter(Boolean).length
    : 0;

  return (
    <>
      <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-lg mx-auto px-4 py-4">
          {/* Title Row */}
          <div className="flex items-center justify-between mb-4">
            {isDetail ? (
              <button
                onClick={() => navigate(-1)}
                className="p-2 -ml-2 text-gray-600 hover:text-gray-900"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            ) : (
              <h1 className="text-xl font-bold text-gray-900">Rick and Morty list</h1>
            )}

            {isHome && (
              <div className="flex items-center gap-1">
                {/* Deleted characters link */}
                {state.deletedCharacters.length > 0 && (
                  <Link
                    to="/deleted"
                    className="relative p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="Deleted characters"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {state.deletedCharacters.length}
                    </span>
                  </Link>
                )}
                {/* Favorites link */}
                <Link
                  to="/favorites"
                  className="relative p-2 text-gray-600 hover:text-primary transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {favoriteCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-favorite text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {favoriteCount}
                    </span>
                  )}
                </Link>
              </div>
            )}
          </div>

          {/* Search Bar */}
          {showFilters && (
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search or filter results"
                  value={searchQuery}
                  onChange={(e) => onSearch?.(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <button
                onClick={() => setIsFilterModalOpen(true)}
                className="relative p-3 bg-gray-100 rounded-xl text-gray-600 hover:bg-gray-200 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                {activeFiltersCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Filter Modal */}
      {isFilterModalOpen && filters && onFilterChange && (
        <FilterModal
          filters={filters}
          onFilterChange={onFilterChange}
          onClose={() => setIsFilterModalOpen(false)}
          sortOrder={sortOrder}
          onSortChange={onSortChange}
          characterTab={characterTab}
          onCharacterTabChange={onCharacterTabChange}
        />
      )}
    </>
  );
}
