import React from 'react';
import './Testimonial.css';

const testimonials = [
    {
        name: "John Doe",
        role: "Software Engineer",
        message: "Working with this developer was an excellent experience. They delivered high-quality code on time and exceeded our expectations."
    },
    {
        name: "Jane Smith",
        role: "Product Manager",
        message: "The website they built for us has significantly improved our user engagement and conversion rates. Highly recommended!"
    },
    {
        name: "Emily Johnson",
        role: "UX Designer",
        message: "Their attention to detail and commitment to user experience is outstanding. The design they created is both beautiful and functional."
    },
    {
        name: "Michael Brown",
        role: "CTO",
        message: "Their expertise in web development and problem-solving skills were crucial in the success of our project. We look forward to working with them again."
    },
    {
        name: "Sarah Lee",
        role: "Marketing Director",
        message: "The website they developed has been a game-changer for our online presence. It has helped us reach a wider audience and grow our business."
    },
    {
        name: "David Wilson",
        role: "Entrepreneur",
        message: "Their professionalism and dedication to delivering a top-notch product were evident throughout the project. I highly recommend their services."
    }
];

const Testimonial = () => {
    return (
        <section className="testimonial-section">
            <h2>Testimonials</h2>
            <div className="testimonial-grid">
                {testimonials.map((item, index) => (
                    <div
                        key={index}
                        className="testimonial-card"
                        
                    >
                        <p className="message">"{item.message}"</p>
                        <h4>{item.name}</h4>
                        <span>{item.role}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonial;