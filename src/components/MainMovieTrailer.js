import React from "react";
import VideoTrailerTitle from "./VideoTrailerTitle";
import VideoTrailer from "./VideoTrailer";
import { useSelector } from "react-redux";

const MainMovieTrailer = () => {
  const movie = useSelector((store) => store.movie?.playingMovie);

  if (!movie) return;

  const mainMovie = movie[0];
  // console.log(mainMovie)

  const {original_title, overview, id} = mainMovie;
  // const filterMovie = movie.filter();

  return (
    <>
      <VideoTrailerTitle title={original_title} desc={overview} />
      <VideoTrailer movieId={id}/>
    </>
  );
};

export default MainMovieTrailer;
