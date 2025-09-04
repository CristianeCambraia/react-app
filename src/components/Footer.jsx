// Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© {new Date().getFullYear()} My React App. All rights reserved.</p>
      <div style={styles.links}>
        <a href="#privacy" style={styles.link}>Privacy Policy</a>
        <a href="#terms" style={styles.link}>Terms of Service</a>
        <a href="#contact" style={styles.link}>Contact</a>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    marginTop: '2rem',
    padding: '1.5rem',
    backgroundColor: '#282c34',
    color: '#fff',
    textAlign: 'center',
  },
  text: {
    marginBottom: '0.5rem',
  },
  links: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
  },
  link: {
    color: '#61dafb',
    textDecoration: 'none',
  },
};

export default Footer;
