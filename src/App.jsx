import React from "react";
import './App.css';
import About from "./components/About";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Projects from "./components/Projects";
import Skill from "./components/Skill";
import Home from "./components/Home"; 
import WhatsAppFloat from "./components/Whatsapp"; 
import HireMeFloat from "./components/Hireme";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Testimonial from "./components/Testimonial";
function App() {
  return (
    <div className="App">
      <Navbar />
      <h1>My Portfolio</h1>
      <p>Welcome to my portfolio website!</p>
      <Home />
       <About />
       <Projects />
        <Skill />
         <Contact />
              <Footer />
        <WhatsAppFloat />
        <HireMeFloat />
          <Services />
          <Testimonial />
        

    </div>
   
  );
}

export default App;