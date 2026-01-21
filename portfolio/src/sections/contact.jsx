
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_h9fr1n2",
        "template_itfgfm6",
        formRef.current,
        {
          publicKey: "9Ke72a4Oo2d7VV665",
        }
      )
      .then(
        () => {
          setStatus("success");
          formRef.current.reset();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setStatus("error");
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      {/* Background Glow */}
      <div className="contact-bg-glow"></div>

      <div className="contact-container">
        {/* Heading */}
        <div className="contact-header">
          <h2>
            Contact <span>Me</span>
          </h2>
          <p>
            I’m open to opportunities, collaborations, and professional
            discussions. Feel free to reach out.
          </p>
        </div>

        {/* Form */}
        <form ref={formRef} onSubmit={sendEmail} className="contact-form">
          <div className="input-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="from_name"
              required
              placeholder="Your full name"
            />
          </div>

          <div className="input-group">
            <label>Email *</label>
            <input
              type="email"
              name="from_email"
              required
              placeholder="Your email address"
            />
          </div>

          <div className="input-group">
            <label>Message *</label>
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Write your message here..."
            />
          </div>

          <button type="submit" className="contact-btn">
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="status success">
              ✅ Message sent successfully!
            </p>
          )}
          {status === "error" && (
            <p className="status error">
              ❌ Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
