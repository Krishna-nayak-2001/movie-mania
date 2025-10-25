import React, { useEffect } from "react";
import Login from "./Login";
import BrowseMovie from "./BrowseMovie";
import { Route, Routes } from "react-router-dom";


const Body = () => {
 

  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/browse" element={<BrowseMovie />}></Route>
      </Routes>
    </div>
  );
};

export default Body;
