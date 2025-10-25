import React from "react";
import { POSTER_PATH_MOVIES } from "../utils/constants";

const MovieCards = ({ posterPath }) => {
  return (
    <div className="w-48">
      <img
        className="rounded-lg hover:opacity-80"
        src={POSTER_PATH_MOVIES + posterPath}
        alt="movie poster"
      />
    </div>
  );
};

export default MovieCards;
