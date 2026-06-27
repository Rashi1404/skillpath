import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.code}>404</h1>
      <h2 style={styles.title}>Page Not Found</h2>
      <p style={styles.message}>
        Oops! The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" style={styles.button}>
        ← Go Back Home
      </Link>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: '#f8f9fa',
  },
  code: {
    fontSize: '8rem',
    color: '#e94560',
    margin: 0,
    lineHeight: 1,
  },
  title: {
    fontSize: '2rem',
    color: '#1a1a2e',
    marginBottom: '1rem',
  },
  message: {
    color: '#666',
    fontSize: '1.1rem',
    marginBottom: '2rem',
    maxWidth: '400px',
  },
  button: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '1rem 2rem',
    borderRadius: '50px',
    textDecoration: 'none',
    fontSize: '1.1rem',
    fontWeight: 'bold',
  },
};

export default NotFoundPage;
