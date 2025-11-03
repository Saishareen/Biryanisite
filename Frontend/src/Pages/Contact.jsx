// src/pages/Contact.js
import React, { useState } from "react";
import bgImg from "../assets/contactpage.jpg";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        console.log("Message sent:", data);
      } else {
        alert(data.message || "Message failed.");
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <section
      className="min-h-screen bg-cover bg-center py-16 px-6"
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundAttachment: "fixed",
        backgroundBlendMode: "overlay",
      }}
    >
      <div className="bg-opacity-90 backdrop-blur-sm max-w-5xl mx-auto grid md:grid-cols-2 gap-12 bg-white rounded-xl shadow-xl p-8">
        {/* Contact Info */}
        <div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">📞 Contact Us</h2>
          <p className="text-gray-700 mb-6">
            We'd love to hear from you! Whether you have questions, want to book
            an event, or just say hi—drop us a message.
          </p>
          <ul className="text-gray-800 space-y-3">
            <li>
              <strong>📍 Address:</strong> 123 Spice Street, Visakhapatnam, India
            </li>
            <li>
              <strong>📞 Phone:</strong>{" "}
              <a href="tel:+919999999999" className="text-red-600 hover:underline">
                +91 99999 99999
              </a>
            </li>
            <li>
              <strong>📧 Email:</strong>{" "}
              <a
                href="mailto:contact@biryanihouse.com"
                className="text-red-600 hover:underline"
              >
                contact@biryanihouse.com
              </a>
            </li>
            <li>
              <strong>🕒 Hours:</strong> Mon–Sun: 10 AM – 11 PM
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded"
              ></textarea>
              <button
                type="submit"
                className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600 transition"
              >
                Send Message
              </button>
            </form>
          ) : (
            <div className="text-center text-green-700 font-semibold bg-green-100 p-6 rounded-lg">
              ✅ Thank you, {formData.name}! We’ll get back to you soon.
              <button
                className="block mt-4 text-red-600 underline"
                onClick={() => setSubmitted(false)}
              >
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
