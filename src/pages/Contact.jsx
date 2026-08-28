import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Message sent successfully!");

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <main className="contact-page">
      <div className="contact-header">
        <p>GET IN TOUCH</p>

        <h1>CONTACT US</h1>

        <p>
          Have a question? Send us a message.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            required
          />
        </div>

        <div>
          <label>Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
          />
        </div>

        <div>
          <label>Message</label>

          <textarea
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
            }}
            required
          />
        </div>

        <button type="submit">
          SEND MESSAGE
        </button>
      </form>
    </main>
  );
}