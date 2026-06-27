import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.brand}>
          <h3 style={styles.brandName}>SkillPath</h3>
          <p style={styles.tagline}>Empowering your learning journey.</p>
        </div>
        <div style={styles.links}>
          <h4>Quick Links</h4>
          <ul style={styles.linkList}>
            <li><Link to="/" style={styles.link}>Home</Link></li>
            <li><Link to="/about" style={styles.link}>About</Link></li>
            <li><Link to="/contact" style={styles.link}>Contact</Link></li>
          </ul>
        </div>
        <div style={styles.contact}>
          <h4>Contact</h4>
          <p>Email: support@skillpath.com</p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
      </div>
      <div style={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} SkillPath. All rights reserved.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '2rem 0 1rem',
    marginTop: 'auto',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    gap: '2rem',
  },
  brandName: {
    color: '#e94560',
    marginBottom: '0.5rem',
  },
  tagline: {
    color: '#aaa',
    fontSize: '0.9rem',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    lineHeight: '2',
  },
  link: {
    color: '#aaa',
    textDecoration: 'none',
  },
  contact: {
    color: '#aaa',
  },
  bottom: {
    textAlign: 'center',
    marginTop: '2rem',
    paddingTop: '1rem',
    borderTop: '1px solid #333',
    color: '#666',
    fontSize: '0.85rem',
  },
};

export default Footer;
