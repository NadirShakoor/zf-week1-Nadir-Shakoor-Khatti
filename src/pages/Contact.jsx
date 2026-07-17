import { useState, useEffect } from 'react';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState(''); 

  useEffect(function() {
    document.title = "Contact | My Portfolio";
  }, []);

  function handleNameChange(e) { setName(e.target.value); }
  function handleEmailChange(e) { setEmail(e.target.value); }
  function handleMessageChange(e) { setMessage(e.target.value); }

  function handleFormSubmit(e) {
    e.preventDefault();
    if (name && email && message) {
      setSubmittedName(name); // Temporarily store the name before reset
      setSuccess(true);
      
      // Reset inputs immediately
      setName('');
      setEmail('');
      setMessage('');

      // Return back to form after 4 seconds
      setTimeout(function() {
        setSuccess(false);
        setSubmittedName('');
      }, 4000);
    }
  }

  return (
    <main className="container">
      {/* Page Header */}
      <div className="contact-header">
        <span className="contact-subtitle">GET IN TOUCH</span>
        <h2 className="contact-main-title">Let's Connect</h2>
        <div className="title-bar"></div>
      </div>

      {/* Modern Split Layout */}
      <div className="contact-layout">
        
        {/* Left Side: Contact Information Cards */}
        <div className="contact-info">
          <div className="info-card">
            <div className="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </div>
            <div className="info-details">
              <h4>Email Me</h4>
              <p>nkhatti17@gmail.com</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
            </div>
            <div className="info-details">
              <h4>Location</h4>
              <p>Badin, Sindh, Pakistan</p>
            </div>
          </div>
        </div>

        
        <div className="contact-form-container">
          {success ? (
            <div className="success-card">
              <div className="success-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <h3>Message Sent!</h3>
              <p>Thank you, {submittedName}. I will get back to you shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="formName">Full Name</label>
                <input 
                  type="text" 
                  id="formName" 
                  value={name} 
                  onChange={handleNameChange} 
                  required 
                  placeholder="Enter your name" 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="formEmail">Email Address</label>
                <input 
                  type="type" 
                  id="formEmail" 
                  value={email} 
                  onChange={handleEmailChange} 
                  required 
                  placeholder="you@example.com" 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="formMessage">Message</label>
                <textarea 
                  id="formMessage" 
                  rows="5" 
                  value={message} 
                  onChange={handleMessageChange} 
                  required 
                  placeholder="Tell me about your project..." 
                />
              </div>
              
              <button type="submit" className="btn btn-primary submit-btn">
                Send Message
              </button>
            </form>
          )}
        </div>

      </div>
    </main>
  );
}

export default Contact;