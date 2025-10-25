import { useEffect } from "react";
import { Movie_api_option } from "../utils/constants";
import { useDispatch } from "react-redux";
import { nowPlayingMovies } from "../features/movieSlice";

const useNowPlayingMovie = () => {
    const dispatch = useDispatch();

    const fetchMovie = async () => {
        const res = await fetch(
          "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
          Movie_api_option
        );
        const json = await res.json();
        // console.log(json.results);
        dispatch(nowPlayingMovies(json.results));
      };
    
      useEffect(() => {
        fetchMovie();
      }, []);
}


export default useNowPlayingMovie;