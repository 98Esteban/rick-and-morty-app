import React, { useState } from 'react';
import { CharacterFilter, CharacterTab, SortOrder } from '../types';

interface FilterModalProps {
  filters: CharacterFilter;
  onFilterChange: (filters: CharacterFilter) => void;
  onClose: () => void;
  sortOrder?: SortOrder;
  onSortChange?: (order: SortOrder) => void;
  characterTab?: CharacterTab;
  onCharacterTabChange?: (tab: CharacterTab) => void;
}

type SpeciesTab = 'all' | 'Human' | 'Alien';

export function FilterModal({ filters, onFilterChange, onClose, sortOrder = 'asc', onSortChange, characterTab: externalTab = 'all', onCharacterTabChange }: FilterModalProps) {
  const [localFilters, setLocalFilters] = useState<CharacterFilter>(filters);
  const [characterTab, setCharacterTab] = useState<CharacterTab>(externalTab);
  const [speciesTab, setSpeciesTab] = useState<SpeciesTab>(
    (filters.species as SpeciesTab) || 'all'
  );

  const handleApply = () => {
    const newFilters: CharacterFilter = {
      ...localFilters,
      species: speciesTab === 'all' ? '' : speciesTab,
    };
    onFilterChange(newFilters);
    onCharacterTabChange?.(characterTab);
    onClose();
  };

  const PillButton = ({
    active,
    onClick,
    children,
  }: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
  }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
        active
          ? 'bg-primary text-white'
          : 'bg-white text-gray-600 border border-gray-200 hover:border-primary'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onClose}
            className="p-2 -ml-2 text-gray-600 hover:text-gray-900"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Characters Filter */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Characters</h3>
          <div className="flex flex-wrap gap-2">
            <PillButton
              active={characterTab === 'all'}
              onClick={() => setCharacterTab('all')}
            >
              All
            </PillButton>
            <PillButton
              active={characterTab === 'starred'}
              onClick={() => setCharacterTab('starred')}
            >
              Starred
            </PillButton>
            <PillButton
              active={characterTab === 'others'}
              onClick={() => setCharacterTab('others')}
            >
              Others
            </PillButton>
          </div>
        </div>

        {/* Species Filter */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Specie</h3>
          <div className="flex flex-wrap gap-2">
            <PillButton
              active={speciesTab === 'all'}
              onClick={() => setSpeciesTab('all')}
            >
              All
            </PillButton>
            <PillButton
              active={speciesTab === 'Human'}
              onClick={() => setSpeciesTab('Human')}
            >
              Human
            </PillButton>
            <PillButton
              active={speciesTab === 'Alien'}
              onClick={() => setSpeciesTab('Alien')}
            >
              Alien
            </PillButton>
          </div>
        </div>

        {/* Status Filter - CSS Grid */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Status</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <PillButton
              active={!localFilters.status}
              onClick={() => setLocalFilters({ ...localFilters, status: '' })}
            >
              All
            </PillButton>
            <PillButton
              active={localFilters.status === 'Alive'}
              onClick={() => setLocalFilters({ ...localFilters, status: 'Alive' })}
            >
              Alive
            </PillButton>
            <PillButton
              active={localFilters.status === 'Dead'}
              onClick={() => setLocalFilters({ ...localFilters, status: 'Dead' })}
            >
              Dead
            </PillButton>
            <PillButton
              active={localFilters.status === 'unknown'}
              onClick={() => setLocalFilters({ ...localFilters, status: 'unknown' })}
            >
              Unknown
            </PillButton>
          </div>
        </div>

        {/* Gender Filter - CSS Grid */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Gender</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <PillButton
              active={!localFilters.gender}
              onClick={() => setLocalFilters({ ...localFilters, gender: '' })}
            >
              All
            </PillButton>
            <PillButton
              active={localFilters.gender === 'Male'}
              onClick={() => setLocalFilters({ ...localFilters, gender: 'Male' })}
            >
              Male
            </PillButton>
            <PillButton
              active={localFilters.gender === 'Female'}
              onClick={() => setLocalFilters({ ...localFilters, gender: 'Female' })}
            >
              Female
            </PillButton>
            <PillButton
              active={localFilters.gender === 'unknown'}
              onClick={() => setLocalFilters({ ...localFilters, gender: 'unknown' })}
            >
              Unknown
            </PillButton>
          </div>
        </div>

        {/* Sort Order */}
        {onSortChange && (
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-500 mb-3">Sort by name</h3>
            <div className="flex flex-wrap gap-2">
              <PillButton
                active={sortOrder === 'asc'}
                onClick={() => onSortChange('asc')}
              >
                A → Z
              </PillButton>
              <PillButton
                active={sortOrder === 'desc'}
                onClick={() => onSortChange('desc')}
              >
                Z → A
              </PillButton>
            </div>
          </div>
        )}

        {/* Apply Button */}
        <button
          onClick={handleApply}
          className="w-full py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-colors"
        >
          Filter
        </button>
      </div>
    </div>
  );
}
