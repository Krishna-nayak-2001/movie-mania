import React, { useEffect } from "react";
import Navbar from "./Navbar";
import MainMovieTrailer from "./MainMovieTrailer";
import SecondaryContainer from "./SecondaryContainer";
import useNowPlayingMovie from "../customHooks/useNowPlayingMovie";
import usePopularMovies from "../customHooks/usePopularMovie";

const BrowseMovie = () => {

  useNowPlayingMovie();
  usePopularMovies();

  return (
    <div className="w-screen">
      <Navbar />
      <MainMovieTrailer />
      <SecondaryContainer/>
    </div>
  );
};

export default BrowseMovie;
