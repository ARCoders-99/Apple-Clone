import React from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Highlights from "./Components/Highlights";
import Footer from "./Components/Footer";
// import Model from "./Components/Model";
import HowItWorks from "./Components/HowItWorks";
import Features from "./Components/Features";

function App() {
  return (
    <>
      <main className="bg-black">
        <Navbar></Navbar>
        <Hero></Hero>
        <Highlights></Highlights>
        {/* <Model></Model> */}
        <Features></Features>
        <HowItWorks></HowItWorks>
        <Footer></Footer>
      </main>
    </>
  );
}

export default App;
