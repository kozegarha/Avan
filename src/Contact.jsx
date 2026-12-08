import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!name || !email || !message) {
      alert("لطفاً همه فیلدها را پر کنید");
      return;
    }

    setSubmitted(true);

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section className="contact" id="contact">
      <h2>با ما در ارتباط باشید</h2>
      <p>برای شروع همکاری، پیام خود را ارسال کنید.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="نام شما"
          required
          value={name}
          onChange={(e) => {
  setName(e.target.value);
  setSubmitted(false);
}}
        />

        <input
          type="email"
          placeholder="ایمیل شما"
          required
          pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
          value={email}
         onChange={(e) => {
  setEmail(e.target.value);
  setSubmitted(false);
}}
        />

        <textarea
          placeholder="پیام شما"
          required
          value={message}
          minLength={10}
          maxLength={500}
          onChange={(e) => {
  setMessage(e.target.value);
  setSubmitted(false);
}}
        />
        <p className="message-count">
  {message.length} / 500
</p>

        <button type="submit">ارسال پیام</button>

        {submitted && <p>پیام شما با موفقیت ثبت شد 🌱</p>}
      </form>
    </section>
  );
}

export default Contact;