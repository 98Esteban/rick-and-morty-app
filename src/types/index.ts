// Character types
export interface Character {
  id: string;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: CharacterGender;
  origin: Location;
  location: Location;
  image: string;
  episode: Episode[];
  created: string;
}

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown';

// Location types
export interface Location {
  id?: string;
  name: string;
  type?: string;
  dimension?: string;
  residents?: Character[];
  created?: string;
}

// Episode types
export interface Episode {
  id: string;
  name: string;
  air_date: string;
  episode: string;
  characters?: Character[];
  created: string;
}

// API Response types
export interface CharactersResponse {
  characters: {
    info: PageInfo;
    results: Character[];
  };
}

export interface CharacterResponse {
  character: Character;
}

export interface PageInfo {
  count: number;
  pages: number;
  next: number | null;
  prev: number | null;
}

// Filter types
export interface CharacterFilter {
  name?: string;
  status?: CharacterStatus | '';
  species?: string;
  gender?: CharacterGender | '';
}

// Sort types
export type SortOrder = 'asc' | 'desc';

// Character tab filter
export type CharacterTab = 'all' | 'starred' | 'others';

// Comment types
export interface Comment {
  id: string;
  characterId: string;
  text: string;
  author: string;
  createdAt: string;
}

// App state types
export interface AppState {
  favorites: string[];
  deletedCharacters: string[];
  comments: Record<string, Comment[]>;
}
