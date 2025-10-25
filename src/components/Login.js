import React, { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";
import netflix_background_img from "../assets/IN-en-20240624-POP_SIGNUP_TWO_WEEKS-perspective_WEB_13cda806-d858-493e-b4aa-f2792ff965dc_large.jpg";
import validateForm from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { USER_PROFILE } from "../utils/constants";
import { addUser } from "../features/userSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const handleMessageToggle = () => {
    setShowMessage(!showMessage);
  };

  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const handleSubmit = () => {
    const msg = validateForm(email.current.value, password.current.value);
    setError(msg);
    if (msg) return;

    if (isSignUp) {
      //sign up
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
        name.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name.current.value,
            photoURL: USER_PROFILE
          })
            .then(() => {
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                })
              );
            })
            .catch((error) => {
             setError(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setError(errorCode + "" + errorMessage);
        });
    } else {
      //sign in
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          // console.log(user);
          navigate("/");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setError(errorCode + "" + errorMessage);
        });
    }
  };

  const handleButtonClick = (e) => {
    e.preventDefault();
    setIsSignUp(!isSignUp);
  };

  return (
    <div className="">
      <Navbar />
      <div className="">
        <img
          className="absolute"
          src={netflix_background_img}
          alt="Background"
        />
      </div>

      <div>
        <form
          onClick={(e) => handleSubmit(e.preventDefault())}
          className="bg-black bg-opacity-75 absolute w-3/12 my-36 rounded-xl m-auto right-0 left-0 text-white p-8"
        >
          {!isSignUp ? (
            <h1 className="font-bold text-3xl text-center py-4">Sign In</h1>
          ) : (
            <h1 className="font-bold text-3xl text-center py-4">Sign Up</h1>
          )}
          {isSignUp && (
            <input
              ref={name}
              type="text"
              placeholder="Name"
              className="bg-black border-white border rounded-lg bg-opacity-75 p-4 my-4 w-full "
            />
          )}
          <input
            ref={email}
            type="email"
            placeholder="Email Address"
            className="bg-black border-white border rounded-lg bg-opacity-75 p-4 my-4 w-full "
          />
          <input
            ref={password}
            type="password"
            placeholder="********"
            className="bg-black border rounded-lg bg-opacity-75 p-4 my-4 w-full "
          />
          <p className="text-xs text-red-500">{error}</p>
          <button className="p-2 my-2 bg-red-500 rounded-lg w-full">
            {!isSignUp ? "Sign In" : "Sign Up"}
          </button>
          {!isSignUp ? (
            <button
              onClick={handleButtonClick}
              className="py-4 text-md text-gray-400"
            >
              New to Netflix?
              <span className="text-white font-bold hover:underline cursor-pointer mx-2">
                Sign Up Now.
              </span>
            </button>
          ) : (
            <button
              onClick={handleButtonClick}
              className="py-4 text-md text-gray-400"
            >
              Already Registered?
              <span className="text-white font-bold hover:underline cursor-pointer mx-2">
                Sign In Now.
              </span>
            </button>
          )}
          <p className="text-xs py-4 text-gray-400">
            This page is protected by Google reCAPTCHA to ensure you're not a
            bot.
            <span
              onClick={handleMessageToggle}
              className="text-blue-400 cursor-pointer hover:underline"
            >
              Learn more.
            </span>
            {showMessage && (
              <p className="text-xs py-4 text-gray-400">
                The information collected by Google reCAPTCHA is subject to the
                Google <span className="text-blue-400"> Privacy Policy </span>{" "}
                and <span className="text-blue-400">Terms of Service</span>, and
                is used for providing, maintaining, and improving the reCAPTCHA
                service and for general security purposes (it is not used for
                personalised advertising by Google).
              </p>
            )}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
