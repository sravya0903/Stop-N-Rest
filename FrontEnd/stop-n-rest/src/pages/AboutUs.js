import React from 'react';
import GuestAppBar from '../components/GuestAppBar';
import Footer  from '../components/Footer';
 
const AboutUs = () => {
  const styles = {
    container: {
      fontFamily: "'Segoe UI', sans-serif",
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '0 20px 40px 20px',
      backgroundColor: '#f9f9f9',
      color: '#333',
      animation: 'fadeInContainer 1.2s ease-in',
    },
    banner: {
      width: '90%',
      height: '150px',
      backgroundImage: `url('https://th.bing.com/th/id/OIP.bn0x4I4TNcaq_yCPAuBBngHaB7?w=1920&h=500&rs=1&pid=ImgDetMain')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: '6px 6px 0 0',
      marginBottom: '30px',
      paddingLeft: '100px',
    },
    section: {
      animation: 'fadeInUp 0.8s ease-in',
      marginBottom: '30px',
    },
    heading: {
      color: '#041d38',
      marginBottom: '10px',
      fontSize: '2rem',
    },
    text: {
      lineHeight: '1.6',
      fontSize: '1.5rem',
      textAlign: 'justify',
    },
    list: {
      paddingLeft: '20px',
      listStyleType: 'disc',
    },
    contact: {
      borderTop: '1px solid #ccc',
      paddingTop: '20px',
      marginTop: '40px',
      animation: 'fadeInUp 0.8s ease-in',
    },
    link: {
      color: '#007BFF',
      textDecoration: 'none',
      fontSize: '1rem',
    },
    linkHover: {
      textDecoration: 'underline',
    },
    contactText: {
      fontSize: '1rem',
      textAlign: 'justify',
    },
    keyframes: `
      @keyframes fadeInContainer {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
 
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `
  };
 
  return (
<>
<style>{styles.keyframes}</style>
<GuestAppBar />
<div style={styles.container}>
<div style={styles.banner}></div>
 
        <section style={styles.section}>
<h2 style={styles.heading}>Our Story</h2>
<p style={styles.text}>
            Welcome to <strong>Stop N Rest</strong>, where comfort meets convenience. We’re more than just a place to stay — we are your trusted travel companion on every journey.
<br /><br />
            Founded with a passion for hospitality and a mission to redefine modern travel, Stop N Rest was created to provide travelers with a reliable, relaxing, and rejuvenating experience — wherever the road may lead.
</p>
</section>
 
        <section style={styles.section}>
<h2 style={styles.heading}>What Do We Offer?</h2>
<ul style={{ ...styles.text, ...styles.list }}>
<li>Comfortable and clean accommodations tailored for both short and extended stays.</li>
<li>24/7 customer care to support your every need.</li>
<li>Seamless booking, secure check-ins, and flexible options.</li>
<li>Strategic partnerships with travel platforms and local guides for a complete experience.</li>
</ul>
</section>
 
        <section style={styles.section}>
<h2 style={styles.heading}>Why Choose Us?</h2>
<p style={styles.text}>
            Because we care — about your journey, your comfort, and your peace of mind. Our team works around the clock to ensure that every stay with us is effortless and memorable.
<br /><br />
            Whether you're cruising down the highway or exploring a bustling city, Stop N Rest is your perfect pause point.
</p>
</section>
 
        <section style={styles.section}>
<h2 style={styles.heading}>Meet Our Team</h2>
<p style={styles.text}>
            We are a passionate group of hospitality professionals, designers, and travel enthusiasts — all united by one mission:
<br /><br />
            To help you travel smarter and rest better!
</p>
</section>
 
        <section style={styles.section}>
<h2 style={styles.heading}>Our Mission</h2>
<p style={styles.text}>
            To make every stop feel like home — no matter how far you go.
</p>
</section>
 
        <section style={styles.contact}>
<p style={styles.contactText}>
            Email: <a href="mailto:escalations@stopnrest.com" style={styles.link}>escalations@stopnrest.com</a>
</p>
<p style={styles.contactText}>
            Phone: +91 9313931393
</p>
</section>
</div>
<Footer/>
</>
  );
};
 
export default AboutUs;