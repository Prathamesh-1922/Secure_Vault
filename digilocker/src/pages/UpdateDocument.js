import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { motion } from 'framer-motion';

const UpdateDocument = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const response = await api.get(`/documents/${id}`);
        setFormData(response.data);
      } catch (err) {
        setError('Failed to load document for update');
      }
    };

    fetchDocument();
  }, [id]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/documents/update/${id}`, formData);
      setMessage('Document updated successfully!');
      setTimeout(() => navigate(`/documents/${id}`), 1500);
    } catch (err) {
      setError('Failed to update document');
    }
  };

  const handleCancel = () => {
    navigate(`/documents/${id}`);
  };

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
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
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
          backgroundColor: 'rgba(0,0,0,0.7)',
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
          width: '100%',
          maxWidth: '700px',
          padding: '40px',
          borderRadius: '16px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          color: '#fff',
        }}
      >
        <h3 className="text-center mb-4" style={{ color: '#0dcaf0' }}>✏️ Update Document</h3>

        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <form onSubmit={handleSubmit}>
          <Input label="Name" name="name" value={formData.name || ''} onChange={handleChange} />
          <Input label="Date of Birth" name="dob" value={formData.dob || ''} onChange={handleChange} />
          <Input label="Gender" name="gender" value={formData.gender || ''} onChange={handleChange} />

          {formData.documentType === 'Aadhaar' && (
            <Input label="Aadhaar Number" name="aadhaarNumber" value={formData.aadhaarNumber || ''} onChange={handleChange} />
          )}

          {formData.documentType === 'PAN' && (
            <Input label="PAN Number" name="panNumber" value={formData.panNumber || ''} onChange={handleChange} />
          )}

          {formData.documentType === 'Voter' && (
            <Input label="Voter ID" name="voterId" value={formData.voterId || ''} onChange={handleChange} />
          )}

          {formData.documentType === 'Bank' && (
            <>
              <Input label="IFSC Code" name="ifscCode" value={formData.ifscCode || ''} onChange={handleChange} />
              <Input label="Account Number" name="accountNumber" value={formData.accountNumber || ''} onChange={handleChange} />
              <Input label="Account Type" name="accountType" value={formData.accountType || ''} onChange={handleChange} />
            </>
          )}

          <div className="d-flex justify-content-center gap-3 mt-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="btn btn-success px-4">💾 Update</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="button" className="btn btn-light px-4" onClick={handleCancel}>❌ Cancel</motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const Input = ({ label, name, value, onChange }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4 }}
    className="mb-3"
  >
    <label className="form-label text-light">{label}</label>
    <input
      type="text"
      className="form-control bg-transparent text-white border-light"
      name={name}
      value={value}
      onChange={onChange}
      style={{
        backgroundColor: 'rgba(255,255,255,0.15)',
        border: '1px solid #ccc',
        color: '#fff',
      }}
    />
  </motion.div>
);

export default UpdateDocument;