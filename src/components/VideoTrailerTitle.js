import React from "react";
import { FaPlay } from "react-icons/fa6";
import { FiInfo } from "react-icons/fi";

const VideoTrailerTitle = ({ title, desc }) => {
  return (
      <div className="w-screen aspect-video pt-[20%] px-14 absolute text-white bg-gradient-to-r from-black">
        <h1 className="text-6xl font-bold">{title}</h1>
        <p className="w-1/4 text-sm mt-4">{desc}</p>
        <div className="flex mt-5">
          <button className="flex bg-white text-black p-2 px-10 text-lg gap-2 rounded-lg hover:opacity-80">
            <FaPlay className="mt-1" /> Play
          </button>
          <button className="flex bg-gray-500 opacity-70 text-white p-2 px-10 mx-3 text-lg gap-2 rounded-lg hover:opacity-90">
            <FiInfo className="mt-1"/> More Info
          </button>
        </div>
      </div>
  );
};

export default VideoTrailerTitle;
