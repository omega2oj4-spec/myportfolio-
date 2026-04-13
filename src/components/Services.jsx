import react from "react";
 export default function Services() {
    const services = [
            "web Development",
            "frontend Development",
              " Next.js full stack App",
              "cybersecurity Testing",
              "API & Database setup", 
              "UI/UX Design",       
    ];

    return (
      <section className="services-section">
        <h2>
            services
        </h2>
        <div className="services-grid">
            {services.map((item, index) => (
                <div 
                key={index}
                 className="service-card">
                    {item}
                </div>
            ))}

        </div>

</section>
    );

    }