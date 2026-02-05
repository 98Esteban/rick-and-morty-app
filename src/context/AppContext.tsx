import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Comment, AppState } from '../types';

// Action types
type AppAction =
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'SOFT_DELETE'; payload: string }
  | { type: 'RESTORE_CHARACTER'; payload: string }
  | { type: 'ADD_COMMENT'; payload: Comment }
  | { type: 'DELETE_COMMENT'; payload: { characterId: string; commentId: string } }
  | { type: 'LOAD_STATE'; payload: AppState };

// Initial state
const initialState: AppState = {
  favorites: [],
  deletedCharacters: [],
  comments: {},
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'TOGGLE_FAVORITE': {
      const characterId = action.payload;
      const isFavorite = state.favorites.includes(characterId);
      return {
        ...state,
        favorites: isFavorite
          ? state.favorites.filter((id) => id !== characterId)
          : [...state.favorites, characterId],
      };
    }
    case 'SOFT_DELETE': {
      return {
        ...state,
        deletedCharacters: [...state.deletedCharacters, action.payload],
      };
    }
    case 'RESTORE_CHARACTER': {
      return {
        ...state,
        deletedCharacters: state.deletedCharacters.filter((id) => id !== action.payload),
      };
    }
    case 'ADD_COMMENT': {
      const comment = action.payload;
      const existingComments = state.comments[comment.characterId] || [];
      return {
        ...state,
        comments: {
          ...state.comments,
          [comment.characterId]: [...existingComments, comment],
        },
      };
    }
    case 'DELETE_COMMENT': {
      const { characterId, commentId } = action.payload;
      return {
        ...state,
        comments: {
          ...state.comments,
          [characterId]: (state.comments[characterId] || []).filter(
            (c) => c.id !== commentId
          ),
        },
      };
    }
    case 'LOAD_STATE': {
      return action.payload;
    }
    default:
      return state;
  }
}

// Context
interface AppContextType {
  state: AppState;
  toggleFavorite: (characterId: string) => void;
  isFavorite: (characterId: string) => boolean;
  softDelete: (characterId: string) => void;
  restoreCharacter: (characterId: string) => void;
  isDeleted: (characterId: string) => boolean;
  addComment: (characterId: string, text: string, author: string) => void;
  deleteComment: (characterId: string, commentId: string) => void;
  getComments: (characterId: string) => Comment[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Storage key
const STORAGE_KEY = 'rick-and-morty-app-state';

// Provider
interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const savedState = localStorage.getItem(STORAGE_KEY);
      if (savedState) {
        const parsed = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      }
    } catch (error) {
      console.error('Error loading state from localStorage:', error);
    }
  }, []);

  // Save state to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving state to localStorage:', error);
    }
  }, [state]);

  const toggleFavorite = (characterId: string) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: characterId });
  };

  const isFavorite = (characterId: string): boolean => {
    return state.favorites.includes(characterId);
  };

  const softDelete = (characterId: string) => {
    dispatch({ type: 'SOFT_DELETE', payload: characterId });
  };

  const restoreCharacter = (characterId: string) => {
    dispatch({ type: 'RESTORE_CHARACTER', payload: characterId });
  };

  const isDeleted = (characterId: string): boolean => {
    return state.deletedCharacters.includes(characterId);
  };

  const addComment = (characterId: string, text: string, author: string) => {
    const comment: Comment = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      characterId,
      text,
      author,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_COMMENT', payload: comment });
  };

  const deleteComment = (characterId: string, commentId: string) => {
    dispatch({ type: 'DELETE_COMMENT', payload: { characterId, commentId } });
  };

  const getComments = (characterId: string): Comment[] => {
    return state.comments[characterId] || [];
  };

  const value: AppContextType = {
    state,
    toggleFavorite,
    isFavorite,
    softDelete,
    restoreCharacter,
    isDeleted,
    addComment,
    deleteComment,
    getComments,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Hook
export function useAppContext(): AppContextType {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
