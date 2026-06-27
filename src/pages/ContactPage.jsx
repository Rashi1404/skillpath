import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <main style={styles.main}>
        <div style={styles.container}>
          <h1 style={styles.heading}>Contact Us</h1>
          <p style={styles.subtitle}>We would love to hear from you. Fill out the form below.</p>

          {submitted ? (
            <div style={styles.successMessage}>
              <h2>✅ Thank You!</h2>
              <p>Your message has been sent successfully. We will get back to you soon.</p>
              <button 
                style={styles.resetButton} 
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  style={{ ...styles.input, ...(errors.name ? styles.inputError : {}) }}
                  placeholder="Your full name"
                />
                {errors.name && <span style={styles.errorText}>{errors.name}</span>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ ...styles.input, ...(errors.email ? styles.inputError : {}) }}
                  placeholder="your@email.com"
                />
                {errors.email && <span style={styles.errorText}>{errors.email}</span>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={{ ...styles.input, ...(errors.subject ? styles.inputError : {}) }}
                  placeholder="What is this about?"
                />
                {errors.subject && <span style={styles.errorText}>{errors.subject}</span>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  style={{ ...styles.textarea, ...(errors.message ? styles.inputError : {}) }}
                  placeholder="Write your message here..."
                />
                {errors.message && <span style={styles.errorText}>{errors.message}</span>}
              </div>

              <button type="submit" style={styles.submitButton}>
                Send Message
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  main: {
    flex: 1,
    padding: '3rem 2rem',
    backgroundColor: '#f8f9fa',
  },
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#fff',
    padding: '3rem',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
  },
  heading: {
    color: '#1a1a2e',
    fontSize: '2rem',
    marginBottom: '0.5rem',
    textAlign: 'center',
  },
  subtitle: {
    color: '#888',
    textAlign: 'center',
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '0.5rem',
    color: '#1a1a2e',
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  input: {
    padding: '0.85rem 1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '1rem',
    outline: 'none',
  },
  textarea: {
    padding: '0.85rem 1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '1rem',
    resize: 'vertical',
    fontFamily: 'inherit',
    outline: 'none',
  },
  inputError: {
    borderColor: '#e94560',
  },
  errorText: {
    color: '#e94560',
    fontSize: '0.85rem',
    marginTop: '0.35rem',
  },
  submitButton: {
    backgroundColor: '#e94560',
    color: '#fff',
    border: 'none',
    padding: '1rem',
    fontSize: '1.1rem',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '0.5rem',
  },
  successMessage: {
    textAlign: 'center',
    padding: '2rem',
    color: '#1a1a2e',
  },
  resetButton: {
    marginTop: '1.5rem',
    backgroundColor: '#1a1a2e',
    color: '#fff',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
};

export default ContactPage;
