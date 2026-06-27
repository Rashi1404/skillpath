const HeroSection = ({ title, subtitle, buttonText, onButtonClick }) => {
  return (
    <section style={styles.hero}>
      <div style={styles.content}>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.subtitle}>{subtitle}</p>
        {buttonText && (
          <button style={styles.button} onClick={onButtonClick}>
            {buttonText}
          </button>
        )}
      </div>
    </section>
  );
};

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    color: '#fff',
    padding: '5rem 2rem',
    textAlign: 'center',
    minHeight: '60vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    maxWidth: '800px',
  },
  title: {
    fontSize: '3rem',
    marginBottom: '1rem',
    color: '#e94560',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#ccc',
    marginBottom: '2rem',
    lineHeight: '1.6',
  },
  button: {
    backgroundColor: '#e94560',
    color: '#fff',
    border: 'none',
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    borderRadius: '50px',
    cursor: 'pointer',
  },
};

export default HeroSection;
