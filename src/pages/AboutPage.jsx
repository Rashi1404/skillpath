import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <div style={styles.page}>
      <Navbar />
      <main style={styles.main}>
        <div style={styles.container}>
          <h1 style={styles.heading}>About SkillPath</h1>

          <section style={styles.section}>
            <h2 style={styles.subHeading}>Our Mission</h2>
            <p style={styles.text}>
              SkillPath was created with a simple yet powerful mission: to make quality skill development 
              accessible to everyone. We believe that learning should be structured, engaging, and 
              community-driven. Whether you are a beginner exploring a new field or a professional 
              looking to upskill, SkillPath provides the tools and resources you need to succeed.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.subHeading}>What We Offer</h2>
            <div style={styles.features}>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>🗺️</span>
                <h3>Curated Learning Paths</h3>
                <p>Step-by-step guides designed by experts to take you from beginner to advanced.</p>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>📊</span>
                <h3>Progress Analytics</h3>
                <p>Visual dashboards to track your growth and identify areas for improvement.</p>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>👥</span>
                <h3>Peer Community</h3>
                <p>Collaborate, discuss, and learn alongside a global community of motivated learners.</p>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>🏆</span>
                <h3>Achievement System</h3>
                <p>Earn badges and certificates as you complete milestones and courses.</p>
              </div>
            </div>
          </section>

          <section style={styles.section}>
            <h2 style={styles.subHeading}>Our Story</h2>
            <p style={styles.text}>
              Founded in 2024, SkillPath started as a small project aimed at helping self-taught learners 
              find direction in their studies. Today, we serve thousands of users worldwide, offering 
              structured paths in technology, design, business, and more. Our platform continues to 
              evolve based on user feedback and the ever-changing landscape of education.
            </p>
          </section>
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
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: '#fff',
    padding: '3rem',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
  },
  heading: {
    color: '#1a1a2e',
    fontSize: '2.5rem',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  subHeading: {
    color: '#e94560',
    fontSize: '1.5rem',
    marginTop: '2rem',
    marginBottom: '1rem',
  },
  text: {
    color: '#555',
    lineHeight: '1.8',
    fontSize: '1.05rem',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginTop: '1.5rem',
  },
  featureItem: {
    textAlign: 'center',
    padding: '1.5rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
  },
  featureIcon: {
    fontSize: '2.5rem',
    display: 'block',
    marginBottom: '0.75rem',
  },
};

export default AboutPage;
