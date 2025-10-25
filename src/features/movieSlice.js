import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
  name: "movie",
  initialState: {
    playingMovie: null,
    trailerVideo: null,
  },
  reducers: {
    nowPlayingMovies: (state, action) => {
      state.playingMovie = action.payload;
    },
    playingPopularMovies: (state, action) => {
      state.popularMovie = action.payload;
    },
    addTrailerVideo: (state, action) => {
      state.trailerVideo = action.payload;
    },
  },
});

export const { nowPlayingMovies, addTrailerVideo, playingPopularMovies } = movieSlice.actions;
export default movieSlice.reducer;
