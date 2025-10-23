import { createContext, useEffect, useState, useContext } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const storedFavs = localStorage.getItem("Favourites");
    if (storedFavs) setFavourites(JSON.parse(storedFavs));
  }, []);

  useEffect(() => {
    localStorage.setItem("Favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addToFavs = (movie) => {
    setFavourites((prev) => [...prev, movie]);
  };

  const removeFromFavs = (movieID) => {
    setFavourites((prev) => prev.filter((movie) => movie.id !== movieID));
  };

  const isFaves = (movieID) => {
    return favourites.some((movie) => movie.id === movieID);
  };

  const value = {
    favourites,
    addToFavs,
    removeFromFavs,
    isFaves,
  };

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};
