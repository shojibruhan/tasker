import React from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import TaskBoard2 from "./part_2/TaskBoard2";
// import TaskBoard from "./tasks/TaskBoard";

const App = () => {
  return (
    <>
      <Header />
      <div className="flex flex-col justify-center items-center">
        <HeroSection />
        {/* <TaskBoard /> */}
        <TaskBoard2 />
      </div>
      <Footer />
    </>
  );
};

export default App;
