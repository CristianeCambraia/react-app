// Home.js
import React from 'react';

const Home = () => {
  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Welcome to My React App</h1>
      <p style={styles.paragraph}>
        This is the home page. You can customize it with your content, links, images, and more!
      </p>
      <button style={styles.button}>Get Started</button>
    </main>
  );
};

const styles = {
  container: {
    padding: '2rem',
    textAlign: 'center',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  paragraph: {
    fontSize: '1.2rem',
    color: '#555',
    marginBottom: '2rem',
  },
  button: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    backgroundColor: '#61dafb',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default Home;
