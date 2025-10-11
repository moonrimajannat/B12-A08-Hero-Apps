import React from "react";
import { useNavigate } from "react-router-dom";
import errorImg from "../../../assets/error-404.png"; 

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className=" flex flex-col items-center justify-center px-6 py-20 bg-gray-50 text-center">

      <img
        src={errorImg}
        alt="Error Illustration"
        className="w-64 mb-6 animate-bounce"
      />

      <h1 className="text-5xl font-bold text-gray-800">Oops, page not found!</h1>
      <p className="mt-4 text-gray-500 text-lg">The page you are looking for is not available.</p>
      <div className="mt-6">
        <button
          className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md shadow-md"
          onClick={() => navigate("/")}
        >
          Go Back!
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;
