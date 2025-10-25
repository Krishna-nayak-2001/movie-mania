import React from "react";
import MovieCards from "./MovieCards";

const MovieList = ({ title, movies }) => {
  // console.log(movies);

  // if(movies === "null") return ;

  return (
    <div className="px-4 overflow-hidden">
      <h1 className="text-2xl text-white py-2">{title}</h1>

      <div className="container flex overflow-x-scroll">
        <div className="flex gap-4">
          {movies && movies?.map((poster) => (
            <MovieCards key={poster.id} posterPath={poster?.poster_path} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
