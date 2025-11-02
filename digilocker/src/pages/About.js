import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa'; 

const About = () => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        backgroundImage: "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          zIndex: 0,
        }}
      />

      <Link
        to="/"
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          zIndex: 2,
          backgroundColor: '#ffffffcc',
          color: '#333',
          padding: '8px 16px',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: 'bold',
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
        }}
      >
        <FaHome /> Home
      </Link>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '900px',
          width: '100%',
          padding: '40px',
          borderRadius: '16px',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 0 25px rgba(255, 255, 255, 0.05)',
          color: '#fff',
          border: '1px solid rgba(255, 255, 255, 0.15)',
        }}
      >
        <h2 className="text-center mb-4" style={{ color: '#0dcaf0', fontWeight: 'bold' }}>
          📘 About Document Locker System
        </h2>

        <h4 style={{ color: '#ffc107', fontWeight: '600' }}>🔎 What is it?</h4>
        <p style={{ color: '#e0e0e0', fontSize: '1.1rem', lineHeight: '1.6' }}>
          The <strong>Document Locker System (DLS)</strong> is a secure, centralized platform built to store,
          manage, and retrieve essential documents easily. It supports uploading, viewing, downloading, and
          organizing various document types — all from one place with complete privacy.
        </p>

        <h5 style={{ color: '#ffc107', fontWeight: '600', marginTop: '30px' }}>✨ Key Features</h5>
        <ul style={{ color: '#dcdcdc', fontSize: '1.05rem', lineHeight: '1.8' }}>
          <li>🔐 Encrypted document storage with role-based access</li>
          <li>📧 Email-based Two-Factor Authentication (OTP)</li>
          <li>📄 Supports Aadhaar, PAN, Voter ID, Bank Details, etc.</li>
          <li>🌍 Anytime-anywhere secure document access</li>
          <li>🖥️ Clean UI with responsive & accessible design</li>
        </ul>

        <h5 style={{ color: '#ffc107', fontWeight: '600', marginTop: '30px' }}>💡 Why Choose Us?</h5>
        <p style={{ color: '#e0e0e0', fontSize: '1.1rem', lineHeight: '1.6' }}>
          This system is perfect for citizens managing personal records or organizations handling confidential documents.
          It ensures real-time secure access, modern authentication, and minimal setup.
          Built for the digital era, it replaces paper clutter with digital convenience.
        </p>

        <div className="mt-4 text-center">
          <span style={{ fontSize: '1.05rem', color: '#bbb' }}>
            🔐 Built with <strong>React</strong>, <strong>Spring Boot</strong>, and <strong>MySQL</strong> for performance and reliability.
          </span>
        </div>
      </div>
    </div>
  );
};

export default About;
