import { useNavigate } from 'react-router-dom';

const CTABanner = ({ title, buttonText, buttonLink }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (buttonLink) navigate(buttonLink);
  };

  return (
    <section style={styles.banner}>
      <h2 style={styles.title}>{title}</h2>
      <button style={styles.button} onClick={handleClick}>
        {buttonText}
      </button>
    </section>
  );
};

const styles = {
  banner: {
    background: 'linear-gradient(90deg, #e94560 0%, #ff6b6b 100%)',
    color: '#fff',
    padding: '4rem 2rem',
    textAlign: 'center',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '1.5rem',
  },
  button: {
    backgroundColor: '#fff',
    color: '#e94560',
    border: 'none',
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
};

export default CTABanner;
