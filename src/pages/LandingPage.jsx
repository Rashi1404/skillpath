import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import TestimonialSection from '../components/TestimonialSection';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '📚',
      title: 'Structured Learning',
      description: 'Follow curated learning paths designed by industry experts to master new skills efficiently.',
    },
    {
      icon: '🎯',
      title: 'Goal Tracking',
      description: 'Set personal milestones and track your progress with intuitive dashboards and analytics.',
    },
    {
      icon: '🤝',
      title: 'Community Support',
      description: 'Connect with fellow learners, share insights, and grow together in a supportive environment.',
    },
  ];

  const testimonials = [
    {
      quote: 'SkillPath completely transformed how I approach learning. The structured paths made complex topics manageable.',
      name: 'Sarah Johnson',
      role: 'Software Developer',
    },
    {
      quote: 'I love the progress tracking feature. It keeps me motivated and accountable every single day.',
      name: 'Michael Chen',
      role: 'Data Analyst',
    },
    {
      quote: 'The community here is incredible. I have learned so much from peer discussions and collaborations.',
      name: 'Emily Rodriguez',
      role: 'UX Designer',
    },
  ];

  return (
    <div>
      <HeroSection
        title="Master New Skills with SkillPath"
        subtitle="Your personalized learning companion. Discover structured paths, track your progress, and connect with a community of learners."
        buttonText="Get Started"
        onButtonClick={() => navigate('/about')}
      />

      <section style={styles.features}>
        <h2 style={styles.sectionTitle}>Why Choose SkillPath?</h2>
        <div style={styles.featureGrid}>
          {features.map((f, i) => (
            <FeatureCard key={i} icon={f.icon} title={f.title} description={f.description} />
          ))}
        </div>
      </section>

      <TestimonialSection testimonials={testimonials} />

      <CTABanner
        title="Ready to Start Your Learning Journey?"
        buttonText="Join Now"
        buttonLink="/contact"
      />

      <Footer />
    </div>
  );
};

const styles = {
  features: {
    padding: '4rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    textAlign: 'center',
    color: '#1a1a2e',
    marginBottom: '3rem',
    fontSize: '2rem',
  },
  featureGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '2rem',
  },
};

export default LandingPage;
