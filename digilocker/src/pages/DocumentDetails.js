import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { motion } from 'framer-motion';

const DocumentDetails = () => {
  const { id } = useParams();
  const [document, setDocument] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const response = await api.get(`/documents/${id}`);
        setDocument(response.data);
      } catch (err) {
        setError('Failed to load document');
      }
    };

    fetchDocument();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this document?');
    if (!confirmDelete) return;

    try {
      await api.delete(`/documents/delete/${id}`);
      setMessage('Document deleted successfully.');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError('Failed to delete document');
    }
  };

  if (error) {
    return <div className="alert alert-danger mt-4 text-center">{error}</div>;
  }

  if (message) {
    return <div className="alert alert-success mt-4 text-center">{message}</div>;
  }

  if (!document) {
    return <div className="mt-4 text-center text-light">Loading document details...</div>;
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        backgroundImage: "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        padding: '30px',
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          zIndex: 0,
        }}
      />

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '700px',
          margin: 'auto',
          padding: '40px',
          borderRadius: '16px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          color: '#fff',
        }}
      >
        <div className="text-center mb-4">
          <h4 className="fw-semibold" style={{ color: '#0dcaf0' }}>📄 Document Details</h4>
        </div>

        <div className="text-center mb-4">
          <h5 className="text-uppercase fw-bold text-light">{document.documentType} Document</h5>
          <hr className="mx-auto" style={{ width: '60px', borderTop: '2px solid #0dcaf0' }} />
        </div>

        <div>
          <Detail label="👤 Name" value={document.name} />
          <Detail label="🎂 Date of Birth" value={document.dob} />
          <Detail label="🚻 Gender" value={document.gender} />

          {document.documentType === 'Aadhaar' && (
            <Detail label="🔢 Aadhaar Number" value={document.aadhaarNumber} />
          )}

          {document.documentType === 'PAN' && (
            <Detail label="💼 PAN Number" value={document.panNumber} />
          )}

          {document.documentType === 'Voter' && (
            <Detail label="🗳️ Voter ID" value={document.voterId} />
          )}

          {document.documentType === 'Bank' && (
            <>
              <Detail label="🏦 IFSC Code" value={document.ifscCode} />
              <Detail label="💳 Account Number" value={document.accountNumber} />
              <Detail label="📘 Account Type" value={document.accountType} />
            </>
          )}
        </div>

        <div className="d-flex justify-content-center gap-3 mt-5 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-outline-light rounded-pill"
            onClick={() => navigate('/dashboard')}
          >
            ← Back to Dashboard
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-outline-success rounded-pill"
            onClick={() => navigate(`/documents/update/${id}`)}
          >
            ✏️ Update Document
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-outline-danger rounded-pill"
            onClick={handleDelete}
          >
            🗑️ Delete Document
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

const Detail = ({ label, value }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4 }}
    className="mb-4 pb-2 border-bottom border-light"
  >
    <div className="text-light small mb-1">{label}</div>
    <div className="text-white">{value}</div>
  </motion.div>
);

export default DocumentDetails;