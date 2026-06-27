const FeatureCard = ({ icon, title, description }) => {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{icon}</div>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.description}>{description}</p>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '2rem',
    textAlign: 'center',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    flex: '1 1 280px',
    maxWidth: '350px',
  },
  icon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  title: {
    color: '#1a1a2e',
    marginBottom: '0.75rem',
    fontSize: '1.25rem',
  },
  description: {
    color: '#666',
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },
};

export default FeatureCard;
