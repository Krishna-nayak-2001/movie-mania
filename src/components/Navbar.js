import React, { useEffect } from "react";
import netflix_logo from "../assets/Netflix_Logo_PMS.png";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser, removeUser } from "../features/userSlice";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../utils/firebase";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        navigate("/error");
      });
  };

  // when user sign in or sign up the auth state changes using this api function.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        //if my user signin for the first time it will save the data in my redux store
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          })
        );
        // console.log(user);
        navigate("/browse");
      } else {
        //if user sign out then,
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe()
  }, []);

  return (
    <>
      <div className="flex justify-between w-screen absolute px-8 py-2 bg-gradient-to-b from-black z-10">
        <img src={netflix_logo} alt="LOGO" className="w-48" />

        {user && (
          <div className="p-4 flex gap-6">
            <div className="user-profile">
              <img
                className="w-16"
                src={user?.photoURL}
                alt="user-profile"
              />
            </div>
            <button
              onClick={handleSignOut}
              className="border border-white px-4 text-white rounded-lg "
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
