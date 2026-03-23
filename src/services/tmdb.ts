import type {
  ApiResponse,
  Cast,
  Movie,
  MovieDetail,
  Video,
} from "../types/tmdb";

const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export const IMG_BASE = "https://image.tmdb.org/t/p/w500";
export const IMG_ORIGINAL = "https://image.tmdb.org/t/p/original";

async function fetcher<T>(endpoint: string, params = ""): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}?language=fr-FR${params}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
  return res.json();
}

export const tmdb = {
  getTrending: () => fetcher<ApiResponse<Movie>>("/trending/all/week"),

  getPopularMovies: () => fetcher<ApiResponse<Movie>>("/movie/popular"),

  getTopRated: () => fetcher<ApiResponse<Movie>>("/movie/top_rated"),

  getUpcoming: () => fetcher<ApiResponse<Movie>>("/movie/upcoming"),

  getPopularSeries: () => fetcher<ApiResponse<Movie>>("/tv/popular"),

  getMovieDetail: (id: number) => fetcher<MovieDetail>(`/movie/${id}`),

  getSerieDetail: (id: number) => fetcher<MovieDetail>(`/tv/${id}`),

  getMovieCredits: (id: number) =>
    fetcher<{ cast: Cast[] }>(`/movie/${id}/credits`),

  getSerieCredits: (id: number) =>
    fetcher<{ cast: Cast[] }>(`/tv/${id}/credits`),

  getMovieVideos: (id: number) =>
    fetcher<{ results: Video[] }>(`/movie/${id}/videos`),

  getSerieVideos: (id: number) =>
    fetcher<{ results: Video[] }>(`/tv/${id}/videos`),

  getSimilar: (id: number, type: "movie" | "tv") =>
    fetcher<ApiResponse<Movie>>(`/${type}/${id}/similar`),

  search: (query: string, page = 1) =>
    fetcher<ApiResponse<Movie>>(
      "/search/multi",
      `&query=${encodeURIComponent(query)}&page=${page}`,
    ),
};
