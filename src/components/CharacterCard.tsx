import React from 'react';
import { Link } from 'react-router-dom';
import { Character } from '../types';
import { useAppContext } from '../context/AppContext';

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  const { toggleFavorite, isFavorite, isDeleted } = useAppContext();
  const favorite = isFavorite(character.id);
  const deleted = isDeleted(character.id);

  if (deleted) {
    return null;
  }

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(character.id);
  };

  return (
    <Link to={`/character/${character.id}`}>
      <div className="flex items-center gap-3 py-3 px-4 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100 last:border-b-0">
        {/* Avatar */}
        <img
          src={character.image}
          alt={character.name}
          className="w-10 h-10 rounded-full object-cover flex-shrink-0"
        />

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 truncate">
            {character.name}
          </h3>
          <p className="text-xs text-gray-500 truncate">
            {character.species}
          </p>
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="flex-shrink-0 p-1"
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-5 w-5 transition-colors ${
              favorite ? 'text-favorite fill-favorite' : 'text-gray-300'
            }`}
            viewBox="0 0 24 24"
            fill={favorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>
    </Link>
  );
}
