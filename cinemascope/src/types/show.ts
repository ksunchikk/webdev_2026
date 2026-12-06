export interface Show {
  id: number;
  url: string;
  name: string;
  language: string | null;
  genres: string[];
  status: string;

  premiered: string | null;
  rating: {
    average: number | null;
  };
  image: {
    medium: string;
    original: string | null;
  };
  summary: string | null;
}

export interface ShowSearchResult {
  scope: number;
  show: Show;
}


export interface CastPerson {
  person: {
    id: number;
    name: string;
  };
  character: {
    id: number;
    name: string;
  }
}