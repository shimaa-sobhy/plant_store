import React from "react";
import "../styles/about.css";
import aboutImage from "../assets/person-about.jpg"; // Replace with a relevant plant/shop image

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-image">
          <img src={aboutImage} alt="About Us" />
        </div>

        <div className="about-text">
          <h2>Who Are We?</h2>
          <p>
            We are a dedicated team passionate about indoor and outdoor plants,
            offering everything you need to turn any space into a green and vibrant sanctuary.
          </p>
          <p>
            Our mission is to spread the love of home gardening with modern,
            affordable solutions, ensuring high-quality plants and exceptional customer service.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
