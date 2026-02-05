import React from 'react';
import { Character } from '../types';
import { CharacterCard } from './CharacterCard';
import { useAppContext } from '../context/AppContext';

interface CharacterListProps {
  characters: Character[];
  loading?: boolean;
  showSections?: boolean;
}

export function CharacterList({ characters, loading, showSections = true }: CharacterListProps) {
  const { isFavorite, isDeleted } = useAppContext();

  const visibleCharacters = characters.filter((char) => !isDeleted(char.id));

  const starredCharacters = visibleCharacters.filter((char) => isFavorite(char.id));
  const otherCharacters = visibleCharacters.filter((char) => !isFavorite(char.id));

  if (loading) {
    return (
      <div className="bg-white rounded-2xl overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-3 px-4 border-b border-gray-100 animate-pulse"
          >
            <div className="w-10 h-10 bg-gray-200 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
            <div className="w-5 h-5 bg-gray-200 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (visibleCharacters.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center">
        <div className="text-4xl mb-3">🔍</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">No characters found</h3>
        <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
      </div>
    );
  }

  if (!showSections) {
    return (
      <div className="bg-white rounded-2xl overflow-hidden">
        {visibleCharacters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Starred Characters Section */}
      {starredCharacters.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 py-2">
            Starred Characters ({starredCharacters.length})
          </h2>
          <div className="bg-white rounded-2xl overflow-hidden">
            {starredCharacters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </div>
      )}

      {/* Other Characters Section */}
      {otherCharacters.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 py-2">
            Characters ({otherCharacters.length})
          </h2>
          <div className="bg-white rounded-2xl overflow-hidden">
            {otherCharacters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
