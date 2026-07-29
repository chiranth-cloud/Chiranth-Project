import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.subject ||
      !form.message
    ) {
      alert("Please fill all the fields.");
      return;
    }

    console.log(form);

    setSuccess("✅ Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-info">
          <h2>Let's Connect</h2>

          <p>
            Have a project in mind or just want to say hello?
            Feel free to contact me. I'll get back to you as
            soon as possible.
          </p>

          <div className="info">
            <h4>📍 Bengaluru, Karnataka</h4>
            <h4>📧 chiranthakhilesh@gmail.com</h4>
            <h4>📞 +91 6325478521</h4>
          </div>
        </div>

        <div className="contact-form">

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit">
              Send Message
            </button>

            {success && (
              <p className="success">{success}</p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;