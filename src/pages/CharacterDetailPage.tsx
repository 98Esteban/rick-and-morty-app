import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_CHARACTER } from '../graphql/queries';
import { CommentSection } from '../components';
import { useAppContext } from '../context/AppContext';
import { CharacterResponse } from '../types';

export function CharacterDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite, softDelete, isDeleted, restoreCharacter } = useAppContext();

  const { loading, error, data } = useQuery<CharacterResponse>(GET_CHARACTER, {
    variables: { id },
    skip: !id,
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-lg mx-auto px-4 py-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-gray-600 hover:text-gray-900"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </header>

        <div className="max-w-lg mx-auto px-4 py-8">
          <div className="flex flex-col items-center animate-pulse">
            <div className="w-32 h-32 bg-gray-200 rounded-full mb-4" />
            <div className="h-6 bg-gray-200 rounded w-48 mb-2" />
            <div className="h-4 bg-gray-200 rounded w-32" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data?.character) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-lg mx-auto px-4 py-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-gray-600 hover:text-gray-900"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </header>
        <div className="max-w-lg mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">😵</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Character not found</h3>
            <p className="text-sm text-gray-500 mb-4">
              {error?.message || 'The character you are looking for does not exist.'}
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-primary text-white rounded-full font-medium"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const character = data.character;
  const favorite = isFavorite(character.id);
  const deleted = isDeleted(character.id);

  const handleDelete = () => {
    softDelete(character.id);
    navigate('/');
  };

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className="py-3 border-b border-gray-100 last:border-b-0">
      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-sm text-gray-900">{value || 'Unknown'}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-lg mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-600 hover:text-gray-900"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-6 mb-4">
          {/* Avatar with Favorite */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-4">
              <img
                src={character.image}
                alt={character.name}
                className={`w-32 h-32 rounded-full object-cover ${deleted ? 'opacity-50' : ''}`}
              />
              <button
                onClick={() => toggleFavorite(character.id)}
                className="absolute -bottom-1 -right-1 p-2 bg-white rounded-full shadow-md"
                aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-6 w-6 ${favorite ? 'text-green-500 fill-green-500' : 'text-gray-300'}`}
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
            <h1 className="text-xl font-bold text-gray-900 text-center">
              {character.name}
            </h1>
            {deleted && (
              <span className="mt-2 px-3 py-1 bg-red-100 text-red-600 text-xs font-medium rounded-full">
                Deleted
              </span>
            )}
          </div>

          {/* Character Info - CSS Grid layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <InfoRow label="Specie" value={character.species} />
            <InfoRow label="Status" value={character.status} />
            <InfoRow label="Gender" value={character.gender} />
            <InfoRow label="Origin" value={character.origin.name} />
            <InfoRow label="Location" value={character.location.name} />
            {character.type && <InfoRow label="Type" value={character.type} />}
          </div>
        </div>

        {/* Episodes */}
        {character.episode && character.episode.length > 0 && (
          <div className="bg-white rounded-2xl p-6 mb-4">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">
              Episodes ({character.episode.length})
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {character.episode.slice(0, 12).map((ep) => (
                <span
                  key={ep.id}
                  className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600 text-center"
                >
                  {ep.episode}
                </span>
              ))}
              {character.episode.length > 12 && (
                <span className="px-3 py-1 bg-primary/10 rounded-full text-xs text-primary font-medium text-center">
                  +{character.episode.length - 12} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          {deleted ? (
            <button
              onClick={() => restoreCharacter(character.id)}
              className="w-full py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors text-center"
            >
              Restore Character
            </button>
          ) : (
            <button
              onClick={handleDelete}
              className="w-full py-3 bg-gray-100 text-gray-600 font-semibold rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors text-center"
            >
              Delete Character
            </button>
          )}
        </div>

        {/* Comments Section */}
        <CommentSection characterId={character.id} />
      </div>
    </div>
  );
}
