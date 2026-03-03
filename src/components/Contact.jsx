const Contact = () => {
  return (
    <div className="contact-container">
      <div className="info-card">
        <h2>Find me</h2>
        <p>Gmail: bharatisahoomamuni@gmail.com</p>
      </div>

      <div className="form-card">
        <h2>Get in touch</h2>
        <p>Do you have a project in your mind? Contact me here</p>

        <div className="form-grid">
          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Your Number" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Email Subject" />
        </div>

        <textarea placeholder="Your Message"></textarea>
        <button className="send-btn">Send</button>
      </div>
    </div>
  );
};

export default Contact;
