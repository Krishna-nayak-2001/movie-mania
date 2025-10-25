import { useEffect } from "react";
import { Movie_api_option } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addTrailerVideo } from "../features/movieSlice";

const useMovieTrailerVideo = (movieId) => {
  const dispatch = useDispatch();
  const fetchMovieTrailer = async () => {
    const res = await fetch("https://api.themoviedb.org/3/movie/"+movieId+"/videos", Movie_api_option);
    const json = await res.json();
    // console.log(json);

    const filterMovieTrailer = json.results.filter((trailer) => trailer.type === "Trailer");
    const trailer = filterMovieTrailer.length ? filterMovieTrailer[0] : json.results[0];

    // console.log(trailer);
    dispatch(addTrailerVideo(trailer));
  };

  useEffect(() => {
    fetchMovieTrailer();
  }, []);
};

export default useMovieTrailerVideo;
