export type SessionUser = {
  id: string;
  email: string;
  fullName: string;
};

export type NfTitle = {
  id: string;
  slug: string;
  title: string;
  synopsis: string;
  genre: string;
  maturity_rating: string;
  release_year: number;
  duration_label: string;
  poster_url: string;
  backdrop_url: string;
  video_url: string;
  featured_rank: number;
};
