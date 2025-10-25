import { useEffect } from "react";
import { Movie_api_option } from "../utils/constants";
import { useDispatch } from "react-redux";
import { playingPopularMovies } from "../features/movieSlice";

const usePopularMovies = () => {

    const dispatch = useDispatch();

    const fetchPopularMovie = async() => {
        const res = await fetch("https://api.themoviedb.org/3/movie/popular?language=en-US&page=1", Movie_api_option);
        const json = await res.json();
        // console.log(json.results);
        dispatch(playingPopularMovies(json.results));
    }

    useEffect(() => {
        fetchPopularMovie();
    }, [])
}

export default usePopularMovies;