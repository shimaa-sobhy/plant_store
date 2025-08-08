// src/pages/Contact.jsx
import React from "react";
import "../styles/contact.css";

const Contact = () => {
  return (
    <section className="contact-section py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Contact Us</h2>
        <p className="text-center mb-5 text-light">
          We'd love to hear from you! Whether you have a question about our plants, need help with your order, or just want to say hi, feel free to reach out.
        </p>

        <div className="row">
          <div className="col-md-6 mb-4">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.470643327162!2d31.235711315115927!3d30.04441998188443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458410c3a4a4d8f%3A0xf2a6c8c2c3a8c29a!2sCairo!5e0!3m2!1sen!2seg!4v1619700000000!5m2!1sen!2seg"
              width="100%"
              height="350"
              allowFullScreen=""
              loading="lazy"
              style={{ borderRadius: "12px", border: 0 }}
            ></iframe>
          </div>

          <div className="col-md-6">
            <form className="p-4 shadow rounded ">
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">Name</label>
                <input type="text" className="form-control" id="name" placeholder="Your full name" required />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control" id="email" placeholder="you@example.com" required />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label fw-semibold">Message</label>
                <textarea className="form-control" id="message" rows="4" placeholder="Write your message here..." required></textarea>
              </div>
              <button type="submit" className="btn btn-success w-100 fw-bold">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
