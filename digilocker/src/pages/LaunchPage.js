import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LaunchPage = () => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const features = [
    {
      icon: '📁',
      title: 'Centralized Storage',
      text: 'Aadhaar, PAN, Voter ID, Driving License, Bank Statements — all in one place.',
    },
    {
      icon: '🌐',
      title: 'Universal Access',
      text: 'Access your documents from any device with secure login and 2FA.',
    },
    {
      icon: '🔒',
      title: 'Bank-Level Security',
      text: 'Your data is protected with AES-256 encryption and multi-layer authentication.',
    },
    {
      icon: '📊',
      title: 'Dashboard Insights',
      text: 'See how many documents you have stored, expired, shared, or downloaded.',
    },
    {
      icon: '📤',
      title: 'Easy Upload & Download',
      text: 'Upload scans or enter details manually — export with one click.',
    },
    {
      icon: '📅',
      title: 'Expiry Reminders',
      text: 'Get alerts before your documents expire — never miss a deadline again.',
    },
  ];

  return (
    <>
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          height: 100%;
          overflow: hidden;
          font-family: 'Segoe UI', sans-serif;
        }
      `}</style>

      {/* Background Image */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1950&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: -1,
        }}
      />

      {/* Static Overlay (no opacity animation) */}
      <motion.div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          zIndex: 0,
        }}
      />

      {/* Header Links */}
      <motion.div
        style={{
          position: 'fixed',
          top: 20,
          right: 30,
          zIndex: 2,
          display: 'flex',
          gap: '16px',
        }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {[{ to: '/about', label: 'About' }, { to: '/login', label: 'Login' }, { to: '/register', label: 'Register' }].map(({ to, label }) => (
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} key={to}>
            <Link
              to={to}
              style={{
                backgroundColor: '#ffffffcc',
                color: '#333',
                padding: '10px 18px',
                borderRadius: '10px',
                fontWeight: 'bold',
                textDecoration: 'none',
                boxShadow: '0 3px 8px rgba(0,0,0,0.25)',
              }}
            >
              {label}
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          bottom: 80,
          left: 0,
          right: 0,
          padding: '30px',
          zIndex: 1,
          overflow: 'hidden',
        }}
      >
        <div style={{ maxWidth: '1400px', margin: 'auto' }}>
          {/* Floating Heading */}
          <motion.h1
            style={{
              fontSize: '5rem',
              fontWeight: '900',
              textAlign: 'center',
              marginBottom: '30px',
              color: '#f9f9f9',
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            Welcome to <span style={{ color: '#ff69b4' }}>SecureVault</span>
          </motion.h1>

          {/* Subheading (No flashing) */}
          <p
            style={{
              fontSize: '1.8rem',
              textAlign: 'center',
              maxWidth: '900px',
              margin: '0 auto 60px',
              color: '#ccc',
              lineHeight: '1.6',
            }}
          >
            Your personal document locker — secure, smart, and accessible anytime, anywhere.
          </p>

          {/* Features Grid */}
          <motion.div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '40px',
            }}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            {features.map(({ icon, title, text }, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <motion.h3
                  style={{
                    fontSize: '1.8rem',
                    fontWeight: 'bold',
                    color: '#0dcaf0',
                  }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {icon} {title}
                </motion.h3>
                <p
                  style={{
                    marginTop: '12px',
                    fontSize: '1.2rem',
                    color: '#eee',
                  }}
                >
                  {text}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Why SecureVault Section */}
          <div style={{ marginTop: '80px', textAlign: 'center' }}>
            <p
              style={{
                fontSize: '1.6rem',
                marginBottom: '30px',
                color: '#ddd',
              }}
            >
              🚀 <strong>Why SecureVault?</strong> No more cluttered folders or misplaced IDs — keep everything digital,
              organized, and secure.
            </p>
          </div>
        </div>
      </div>

      {/* Static Footer */}
      <footer
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          textAlign: 'center',
          padding: '20px 0',
          backgroundColor: 'rgba(0,0,0,0.5)',
          fontSize: '1.2rem',
          color: '#bbb',
          zIndex: 2,
        }}
      >
        © {new Date().getFullYear()} SecureVault · All rights reserved
      </footer>
    </>
  );
};

export default LaunchPage;

