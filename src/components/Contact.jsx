import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import "./Contact.css";

// Replace with the real business email before submitting
const CONTACT_EMAIL = "your-email@example.com";

const ENQUIRY_TYPES = [
  "Import Enquiry",
  "Export Enquiry",
  "Request a Business Quote",
  "Business Partnership",
  "General Enquiry",
];

const CONTACT_DETAILS = [
  { Icon: Mail, label: "Business Email" },
  { Icon: Phone, label: "Contact Number" },
  { Icon: MapPin, label: "Global Trade Operations" },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  enquiryType: ENQUIRY_TYPES[0],
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, enquiryType, message } = formData;

    const subject = encodeURIComponent(`${enquiryType} - ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email}\nEnquiry: ${enquiryType}\nMessage: ${message.trim()}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-heading">
        <span>LET'S CONNECT</span>
        <h2 id="contact-title">Ready to Start Your Global Trade Journey?</h2>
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

          {CONTACT_DETAILS.map(({ Icon, label }) => (
            <div className="contact-detail" key={label}>
              <Icon size={22} aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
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
            required
          />

          <select
            name="enquiryType"
            aria-label="Enquiry type"
            value={formData.enquiryType}
            onChange={handleChange}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>

          <textarea
            name="message"
            aria-label="Your message"
            placeholder="Tell us about your requirements..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Send Enquiry <Send size={17} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;