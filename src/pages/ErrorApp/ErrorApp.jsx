import React from 'react'
import { useNavigate } from "react-router-dom";
import errorappImg from '/assets/App-Error.png'
const ErrorApp = () => {
    const navigate = useNavigate();
    
  return (
    <div><div className=" flex flex-col items-center justify-center px-6 py-20 bg-gray-50 text-center">
    
          <img
            src={errorappImg}
            alt=""
            className="w-64 mb-6 animate-bounce"
          />
    
          <h1 className="text-5xl font-bold text-gray-800">OPPS!! APP NOT FOUND</h1>
          <p className="mt-4 text-gray-500 text-lg">The app you are requesting is not found on our system. Please try another apps</p>
          <div className="mt-6">
            <button
              className="px-5 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-md shadow-md"
              onClick={() => navigate("/")}
            >
              Go Back!
            </button>
          </div>
        </div></div>
  )
};
export default ErrorApp;
