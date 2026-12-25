
import { useState } from "react";
import { MapPin, Send } from "lucide-react";
import "./Contact.css";

const ENQUIRY_TYPES = [
  "Import Enquiry",
  "Export Enquiry",
  "Request a Business Quote",
  "Business Partnership",
  "General Enquiry",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  enquiryType: ENQUIRY_TYPES[0],
  message: "",
};

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setStatus("");
    setSuccess(false);

    try {
      const response = await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Submission failed.");
      }

      setSuccess(true);
      setStatus("Your enquiry has been submitted successfully!");
      setFormData(INITIAL_FORM);
    } catch (error) {
      setSuccess(false);
      setStatus(
        error.message || "Unable to submit enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-heading">
        <span>LET'S CONNECT</span>

        <h2 id="contact-title">
          Ready to Start Your Global Trade Journey?
        </h2>

        <p>
          Contact Neon for business quotes, partnerships and import or export
          enquiries.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's Discuss Your Business</h3>

          <p>
            Share your requirements with us. Our team can coordinate your
            business enquiry.
          </p>

          <div className="contact-detail">
            <MapPin size={22} aria-hidden="true" />
            <span>Global Trade Operations</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Submit Your Enquiry</h3>

          <input
            type="text"
            name="name"
            aria-label="Your name"
            autoComplete="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            pattern=".*\S.*"
            maxLength={100}
            required
          />

          <input
            type="email"
            name="email"
            aria-label="Your email"
            autoComplete="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            maxLength={254}
            required
          />

          <select
            name="enquiryType"
            aria-label="Enquiry type"
            value={formData.enquiryType}
            onChange={handleChange}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <textarea
            name="message"
            aria-label="Your message"
            placeholder="Tell us about your requirements..."
            rows="5"
            maxLength={5000}
            value={formData.message}
            onChange={handleChange}
            required
          />

          {status && (
            <p
              role="status"
              aria-live="polite"
              style={{
                color: success ? "green" : "red",
              }}
            >
              {status}
            </p>
          )}

          <button type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Send Enquiry"}
            <Send size={17} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
