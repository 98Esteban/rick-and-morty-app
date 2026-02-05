import React from 'react';
import { CharacterFilter, CharacterStatus, CharacterGender, SortOrder } from '../types';

interface FiltersProps {
  filters: CharacterFilter;
  onFilterChange: (filters: CharacterFilter) => void;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
}

export function Filters({ filters, onFilterChange, sortOrder, onSortChange }: FiltersProps) {
  const handleChange = (field: keyof CharacterFilter, value: string) => {
    onFilterChange({ ...filters, [field]: value });
  };

  return (
    <div className="bg-space-dark/60 rounded-xl p-4 mb-6 border border-rick-green/20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search by Name */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Search by Name
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Search characters..."
              value={filters.name || ''}
              onChange={(e) => handleChange('name', e.target.value)}
              className="input-field w-full pl-10"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* Filter by Status */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Status
          </label>
          <select
            value={filters.status || ''}
            onChange={(e) => handleChange('status', e.target.value as CharacterStatus | '')}
            className="input-field w-full cursor-pointer"
          >
            <option value="">All</option>
            <option value="Alive">Alive</option>
            <option value="Dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        {/* Filter by Species */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Species
          </label>
          <input
            type="text"
            placeholder="e.g., Human, Alien"
            value={filters.species || ''}
            onChange={(e) => handleChange('species', e.target.value)}
            className="input-field w-full"
          />
        </div>

        {/* Filter by Gender */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Gender
          </label>
          <select
            value={filters.gender || ''}
            onChange={(e) => handleChange('gender', e.target.value as CharacterGender | '')}
            className="input-field w-full cursor-pointer"
          >
            <option value="">All</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
      </div>

      {/* Sort Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <span className="text-sm text-gray-400">Sort by name:</span>
        <div className="flex gap-2">
          <button
            onClick={() => onSortChange('asc')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              sortOrder === 'asc'
                ? 'bg-rick-green text-space-dark'
                : 'bg-space-purple text-white hover:bg-rick-green/20'
            }`}
          >
            A → Z
          </button>
          <button
            onClick={() => onSortChange('desc')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              sortOrder === 'desc'
                ? 'bg-rick-green text-space-dark'
                : 'bg-space-purple text-white hover:bg-rick-green/20'
            }`}
          >
            Z → A
          </button>
        </div>
        {(filters.name || filters.status || filters.species || filters.gender) && (
          <button
            onClick={() => onFilterChange({ name: '', status: '', species: '', gender: '' })}
            className="ml-auto text-sm text-rick-green hover:text-white transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
