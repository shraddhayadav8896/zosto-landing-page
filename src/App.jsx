import React, { useState } from "react";
import "./App.css";
import { submitLead } from "./services/api";

const initialForm = {
  name: "",
  companyName: "",
  phone: "",
  email: "",
  companyLength: "",
  service: "",
  requirement: "",
  timeline: "",
  consent: false,
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [successOpen, setSuccessOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.consent) {
      setMessage("Please accept the consent to continue.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          companyName: form.companyName,
          companyLength: form.companyLength,
          city: "",
          service: form.service,
          requirement: form.requirement,
          timeline: form.timeline,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong. Please try again.");
      }

      setForm(initialForm);
      setSuccessOpen(true);
    } catch (error) {
      setMessage(
        error.message || "Unable to submit. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="landing">
      <nav className="navbar">
        <img
          src="/zosto-logo.png"
          alt="Zosto Telecom"
          className="logo"
        />

        <a href="#lead-form" className="nav-btn">
          Get in Touch <span>↗</span>
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="tag">
            <span className="live-dot"></span>
            BUSINESS COMMUNICATION SOLUTIONS
          </div>

          <h1>
            Every Business Deserves <br />
            <span>Better Connections.</span>
          </h1>

          <p className="hero-description">
            From customer engagement to business communication,
            we help businesses connect, communicate and grow
            with reliable digital solutions.
          </p>

          <h3 className="explore-title">Explore Our Solutions</h3>

          <div className="solution-grid">
            <div className="solution-card">
              <div className="solution-icon">✉</div>
              <div>
                <h4>Messaging Solutions</h4>
                <p>Bulk SMS, WhatsApp API &amp; RCS</p>
              </div>
              <span className="card-arrow">↗</span>
            </div>

            <div className="solution-card">
              <div className="solution-icon">◉</div>
              <div>
                <h4>Voice Solutions</h4>
                <p>IVR, Toll-Free &amp; Voice Calling</p>
              </div>
              <span className="card-arrow">↗</span>
            </div>
          </div>

          <div className="hero-bottom">
            <span className="bottom-line"></span>
            <p>Let's build better connections together.</p>
          </div>
        </div>

        <div className="form-card" id="lead-form">
          <div className="form-heading">
            <span className="form-tag">LET'S CONNECT</span>
            <h2>
              Let's Talk Business<span>.</span>
            </h2>
            <p>Share your details and our team will get in touch.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  placeholder="Company name"
                  value={form.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="field">
                <label>Business Email *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Company Length *</label>
                <input
                  type="text"
                  name="companyLength"
                  placeholder="Enter company length"
                  value={form.companyLength}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>Interested Service *</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Bulk SMS">Bulk SMS</option>
                  <option value="WhatsApp Meta Business API Setup">
                    WhatsApp Meta Business API Setup
                  </option>
                  <option value="Google RCS Messaging">
                    Google RCS Messaging
                  </option>
                  <option value="IVR">IVR</option>
                  <option value="Toll-Free Number">Toll-Free Number</option>
                  <option value="CPaaS">CPaaS</option>
                  <option value="Cloud Servers">Cloud Servers</option>
                  <option value="Website Development">
                    Website Development
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="field full-field">
                <label>Tell Us Your Requirement</label>
                <textarea
                  name="requirement"
                  placeholder="How can we help your business?"
                  value={form.requirement}
                  onChange={handleChange}
                  rows="2"
                />
              </div>

              <div className="field full-field">
                <label>When Are You Planning to Get Started?</label>
                <select
                  name="timeline"
                  value={form.timeline}
                  onChange={handleChange}
                >
                  <option value="">Select your timeline</option>
                  <option value="Immediately">Immediately</option>
                  <option value="Within 1 Week">Within 1 Week</option>
                  <option value="Within 1 Month">Within 1 Month</option>
                  <option value="Within 3 Months">Within 3 Months</option>
                  <option value="Just Exploring">Just Exploring</option>
                </select>
              </div>
            </div>

            <label className="consent">
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={handleChange}
                required
              />
              <span>
                I agree to be contacted by Zosto Telecom regarding my enquiry.
              </span>
            </label>

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Enquiry"}
              <span>↗</span>
            </button>

            {message && (
              <p className="form-message" role="alert">
                {message}
              </p>
            )}
          </form>

          <div className="secure-note">
            <span>✓</span> Your information is safe with us.
          </div>
        </div>
      </section>

      {successOpen && (
        <div
          className="success-overlay"
          role="presentation"
        >
          <div
            className="success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <button
              type="button"
              className="success-close"
              onClick={() => setSuccessOpen(false)}
              aria-label="Close popup"
            >
              ×
            </button>

            <div className="success-icon">
              <svg
                viewBox="0 0 52 52"
                aria-hidden="true"
              >
                <circle cx="26" cy="26" r="24" />
                <path d="M15 26l7 7 15-16" />
              </svg>
            </div>

            <h2 id="success-title">Thank You!</h2>

            <p className="success-message">
              Your enquiry has been submitted successfully.
            </p>

            <p className="success-submessage">
              Our team will get in touch with you soon.
            </p>

            <button
              type="button"
              className="success-ok-btn"
              onClick={() => setSuccessOpen(false)}
            >
              OK
            </button>

            <div className="success-brand">
              ZOSTO TELECOM
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;