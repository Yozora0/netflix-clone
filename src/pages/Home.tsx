import HeroBanner from "../components/HeroBanner";
import MovieRow from "../components/MovieRow";
import Navbar from "../components/Navbar";
import SkeletonBanner from "../components/SkeletonBanner";
import SkeletonRow from "../components/SkeletonRow";
import { useFetch } from "../hooks/useFetch";
import { tmdb } from "../services/tmdb";
import type { ApiResponse, Movie } from "../types/tmdb";

export default function Home() {
  const trending = useFetch<ApiResponse<Movie>>(() => tmdb.getTrending(), []);
  const popular = useFetch<ApiResponse<Movie>>(
    () => tmdb.getPopularMovies(),
    [],
  );
  const topRated = useFetch<ApiResponse<Movie>>(() => tmdb.getTopRated(), []);
  const upcoming = useFetch<ApiResponse<Movie>>(() => tmdb.getUpcoming(), []);
  const popularSeries = useFetch<ApiResponse<Movie>>(
    () => tmdb.getPopularSeries(),
    [],
  );

  const hero =
    trending.data?.results.filter((m) => m.backdrop_path).slice(0, 5)[0] ??
    null;

  return (
    <div style={{ background: "#141414", minHeight: "100vh" }}>
      <Navbar />

      {trending.loading ? (
        <SkeletonBanner />
      ) : (
        hero && <HeroBanner movie={hero} />
      )}

      <div
        style={{
          marginTop: "-80px",
          position: "relative",
          zIndex: 10,
          paddingBottom: "40px",
        }}
      >
        {trending.loading ? (
          <SkeletonRow title="Tendances" />
        ) : (
          trending.data && (
            <MovieRow title="Tendances" movies={trending.data.results} />
          )
        )}
        {popular.loading ? (
          <SkeletonRow title="Films populaires" />
        ) : (
          popular.data && (
            <MovieRow title="Films populaires" movies={popular.data.results} />
          )
        )}
        {popularSeries.loading ? (
          <SkeletonRow title="Séries populaires" />
        ) : (
          popularSeries.data && (
            <MovieRow
              title="Séries populaires"
              movies={popularSeries.data.results}
            />
          )
        )}
        {topRated.loading ? (
          <SkeletonRow title="Les mieux notés" />
        ) : (
          topRated.data && (
            <MovieRow title="Les mieux notés" movies={topRated.data.results} />
          )
        )}
        {upcoming.loading ? (
          <SkeletonRow title="Prochainement" />
        ) : (
          upcoming.data && (
            <MovieRow title="Prochainement" movies={upcoming.data.results} />
          )
        )}
      </div>
    </div>
  );
}
