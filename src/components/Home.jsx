import React from "react";
import "./Home.css";
import heroImage from "../assets/hero.png";

function Home(){
  return (
    <div className="Home">
        <img src={heroImage} alt="Hero" className="heroImage" />
      <h2><span>Hello, I'm Oladipo Taiwo</span></h2>
      <p>A passionate Web developer creating clean and functional design</p>
     <div className="Home-buttons">

  <button
    className="btn"
    onClick={() =>
      document.getElementById("projects").scrollIntoView({ behavior: "smooth" })
    }
  >
    View Projects
</button>
  

  <button
   className="btn"
    onClick={() =>
      document.getElementById("Contact").scrollIntoView({ behavior: "smooth" })
    }
    >contact me
    </button> 

 

  </div>
    </div>
  );
}
export default Home;