import { useEffect, useState, useContext } from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";
import Result from "./components/Result/Result";
import About from "./components/About/About";
import PageNotFound from "./components/PageNotFound";
import { Routes, Route } from "react-router-dom"
import SmallScreen from "./components/SmallScreen";
import { TypingContextData } from "./components/TypingContext";


const App = () => {
  const GlobalData = useContext(TypingContextData)
  
  return (
    <div className="bg-black relative min-h-screen flex flex-col justify-between items-center">
      <Navbar />
      <SmallScreen/>
      {GlobalData.AboutSection && <About />}
      
      <div className="hidden sm:block px-8 w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/result" element={<Result />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );

}

export default App;