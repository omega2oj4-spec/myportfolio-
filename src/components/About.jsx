import React from "react";
import './About.css';
function About() {
    return (
<div className="About">
    <h2 style={{ color: 'gold', textalign: 'center' ,padding: '20px' }}>I'm a self-taught developer skilled in JavaScript and React <br />
    and backend technologies like Express and MYsql. I enjoy building app that make life easier.</h2>
<ul>
    <li style={{ color: 'gold' , textalign: 'center'}}>Frontend:React, Javascript, HTML,Css</li>
    <li style={{ color: 'gold' , textalign: 'center'}}>Backend: Node.js, MySQL, Express</li>
    <li style={{ color: 'gold' , textalign: 'center'}}>Tools: Git, APIs, Authentication</li>
</ul>

</div>


    );
}
export default About;
