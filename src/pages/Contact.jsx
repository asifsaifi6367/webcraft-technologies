
import {
  Mail,
  MapPin,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import Container from "../components/common/Container";
import ContactCTA from "../components/home/ContactCTA";
import "./Contact.css";

const Contact = () => {
  const formRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  
const handleSubmit = async (event) => {
  event.preventDefault();

  setLoading(true);
  setStatus("");

  try {
    // 1. Agency ko inquiry email
    await emailjs.sendForm(
      "service_cggm0fw",
      "template_equbf1j",
      formRef.current,
      {
        publicKey: "2HuGGnFBfBaJE0LdG",
      }
    );

    // 2. Customer ko automatic confirmation email
    await emailjs.sendForm(
      "service_cggm0fw",
      "template_57ksdl8",
      formRef.current,
      {
        publicKey: "2HuGGnFBfBaJE0LdG",
      }
    );

    // Success popup
    setShowSuccess(true);
    formRef.current.reset();

  } catch (error) {
    console.error("EmailJS Error:", error);
    setStatus("Something went wrong. Please try again.");

  } finally {
    setLoading(false);
  }
};


  return (
    <div className="contact-page">
      <section className="contact-hero">
        <Container>
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h1>
            Let's Start a
            <br />
            <span>Conversation.</span>
          </h1>
          <p>
            Have a project in mind or looking for the right digital solution?
            Tell us what you need. We'd love to hear from you.
          </p>
        </Container>
      </section>

      <section className="contact-main-section">
        <Container>
          <div className="contact-layout">
            <div className="contact-information">
              <span className="contact-small-label">CONTACT INFORMATION</span>
              <h2>Let's discuss your next project.</h2>
              <p>
                Share your requirements with us. We'll use the information
                to understand your project and discuss the next steps.
              </p>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <span>Email</span>
                  <p>webcrafttechnologies0@gmail.com</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <span>Location</span>
                  <p>India</p>
                </div>
              </div>

              <div className="contact-side-note">
                <MessageSquare size={20} />
                <span>Every great project begins with a conversation.</span>
              </div>
            </div>

            <div className="contact-form-card">
              <h3>Tell Us About Your Project</h3>
              <p className="contact-form-subtitle">
                Fill in the details below to get started.
              </p>

              <form ref={formRef} onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-service">Service Required *</label>
                    <select
                      id="contact-service"
                      name="service"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>Select a service</option>
                      <option>Website Design</option>
                      <option>Web Development</option>
                      <option>E-Commerce Solutions</option>
                      <option>UI/UX Design</option>
                      <option>SEO & Optimization</option>
                      <option>Website Maintenance</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-budget">Estimated Budget</label>
                  <select
                    id="contact-budget"
                    name="budget"
                    defaultValue=""
                  >
                    <option value="">Select your budget</option>
                    <option>Under ₹10,000</option>
                    <option>₹10,000 – ₹25,000</option>
                    <option>₹25,000 – ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>Above ₹1,00,000</option>
                    <option>Not decided yet</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Project Details *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Tell us a little about your project..."
                    required
                  />
                </div>

                <button
                  className="contact-submit-btn"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Inquiry"}
                  {!loading && <ArrowUpRight size={18} />}
                </button>

                {status && (
                  <p className="contact-form-status" role="alert">
                    {status}
                  </p>
                )}

                <p className="contact-form-disclaimer">
                  Your information will only be used to discuss your inquiry.
                </p>
              </form>
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />

      {/* Success Popup */}
      {showSuccess && (
        <div
          className="success-modal-overlay"
          onClick={() => setShowSuccess(false)}
        >
          <div
            className="success-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="success-modal-close"
              onClick={() => setShowSuccess(false)}
              aria-label="Close popup"
            >
              ×
            </button>

            <div className="success-modal-icon">
              ✓
            </div>

            <span className="success-modal-label">
              INQUIRY SUBMITTED
            </span>

            <h2>Thank You!</h2>

            <p>
              Your inquiry has been sent successfully.
              Our team will review your requirements and
              get in touch with you shortly.
            </p>

            <button
              className="success-modal-button"
              onClick={() => setShowSuccess(false)}
            >
              Continue
            </button>

            <span className="success-modal-footer">
              WEBCRAFT TECHNOLOGIES
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
