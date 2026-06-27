const TestimonialSection = ({ testimonials }) => {
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>What Our Users Say</h2>
      <div style={styles.grid}>
        {testimonials.map((t, index) => (
          <div key={index} style={styles.card}>
            <p style={styles.quote}>"{t.quote}"</p>
            <div style={styles.author}>
              <div style={styles.avatar}>{t.name[0]}</div>
              <div>
                <p style={styles.name}>{t.name}</p>
                <p style={styles.role}>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '4rem 2rem',
    backgroundColor: '#f8f9fa',
  },
  heading: {
    textAlign: 'center',
    color: '#1a1a2e',
    marginBottom: '3rem',
    fontSize: '2rem',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '2rem',
    maxWidth: '350px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    flex: '1 1 300px',
  },
  quote: {
    fontStyle: 'italic',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '1.5rem',
  },
  author: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  avatar: {
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    backgroundColor: '#e94560',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.2rem',
  },
  name: {
    fontWeight: 'bold',
    color: '#1a1a2e',
    margin: 0,
  },
  role: {
    color: '#888',
    fontSize: '0.85rem',
    margin: 0,
  },
};

export default TestimonialSection;
