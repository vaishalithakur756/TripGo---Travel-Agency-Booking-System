import React from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import Services from "../components/Services";
import AllTours from "../components/AllTours";
import Experience from "../components/Experience";
import Feedback from "../components/Feedback";
import NewsLetterBox from "../components/NewsLetterBox";

const Home = () => {
  return (
    <div className="relative">
      <Header />
      <SearchBar />
      <Services />
      <AllTours />
      <Experience />
      <Feedback />
      <NewsLetterBox />
    </div>
  );
};

export default Home;
