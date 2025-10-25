import React from "react";
import MovieList from "./MovieList";
import { useSelector } from "react-redux";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movie);
  // const popularMovie = useSelector((store) => store.)

  return (
    movies && (
      <div className="bg-black ">
        <div className="-mt-48 pl-10 relative z-20">
          <MovieList title={"Now Playing"} movies={movies?.playingMovie} />
          <MovieList title={"Popular"} movies={movies?.popularMovie} />
          <MovieList title={"Horror"} movies={movies?.playingMovie} />
          <MovieList title={"Now Playing"} movies={movies?.playingMovie} />
        </div>
      </div>
    )
  );
};

export default SecondaryContainer;
