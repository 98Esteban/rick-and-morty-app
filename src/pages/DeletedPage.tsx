import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_CHARACTERS } from '../graphql/queries';
import { useAppContext } from '../context/AppContext';
import { Character, CharactersResponse } from '../types';

export function DeletedPage() {
  const navigate = useNavigate();
  const { state, restoreCharacter } = useAppContext();

  const { loading, data } = useQuery<CharactersResponse>(GET_CHARACTERS, {
    variables: { page: 1 },
  });

  const deletedCharacters = data?.characters?.results?.filter(
    (char: Character) => state.deletedCharacters.includes(char.id)
  ) || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-gray-600 hover:text-gray-900"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl font-bold text-gray-900">Deleted Characters</h1>
          </div>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4">
        {loading ? (
          <div className="bg-white rounded-2xl overflow-hidden">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-3 px-4 border-b border-gray-100 animate-pulse"
              >
                <div className="w-10 h-10 bg-gray-200 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : deletedCharacters.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">🗑️</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Trash is empty</h3>
            <p className="text-sm text-gray-500">Deleted characters will appear here</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl overflow-hidden">
            {deletedCharacters.map((character: Character) => (
              <div
                key={character.id}
                className="flex items-center gap-3 py-3 px-4 border-b border-gray-100 last:border-b-0"
              >
                <Link to={`/character/${character.id}`}>
                  <img
                    src={character.image}
                    alt={character.name}
                    className="w-10 h-10 rounded-full object-cover opacity-50"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/character/${character.id}`}>
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                      {character.name}
                    </h3>
                    <p className="text-xs text-gray-500 truncate">
                      {character.species}
                    </p>
                  </Link>
                </div>
                <button
                  onClick={() => restoreCharacter(character.id)}
                  className="shrink-0 px-3 py-1.5 bg-green-500 text-white text-xs font-medium rounded-full hover:bg-green-600 transition-colors"
                >
                  Restore
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
