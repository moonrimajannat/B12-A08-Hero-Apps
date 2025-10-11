import React from "react";
import Banner from "../../../components/header/Banner/Banner";
import Picture from "../Pictures/Picture";

const Home = () => {
  return (
    <div>
      <div className="flex justify-center items-center">
        <Banner />
      </div>
      <Picture />
    </div>
  );
};

export default Home;
