import React from "react";
import './Contact.css';
function Contact() {
    return (
        <div className="Contact">
         <form>
            <input type="text" id="yourName" placeholder="Your Name" />
            <input type="email" id="email" placeholder=" Email Address" />
            <textarea id="message"  placeholder="Your Message"></textarea>
            <button>Send Message</button>
          </form>
        </div>
    );
}

export default Contact;