import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../components/MovieContext";
import "./Favourite.css";

function Favourite() {
  const { favourites } = useMovieContext();

  return (
    <div className="favourite-page">
      {favourites.length > 0 ? (
        <>
          <h2>Your Favourites ❤️</h2>
          <div className="movie-list">
            {favourites.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        </>
      ) : (
        <div className="favorites-empty">
          <h2>Your Favorites list is empty</h2>
          <p>Add some movies to your favorites to see them here!</p>
        </div>
      )}
    </div>
  );
}

export default Favourite;
