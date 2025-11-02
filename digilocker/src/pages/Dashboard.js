import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';
import { FaPlus, FaDownload, FaHome } from 'react-icons/fa';

const Dashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    documentType: '',
    name: '',
    dob: '',
    gender: '',
    aadhaarNumber: '',
    panNumber: '',
    voterId: '',
    ifscCode: '',
    accountNumber: '',
    accountType: '',
  });

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await api.get('/documents/list');
      setDocuments(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3000);
  };

  const handleDownload = async (id, fileName = 'document.txt') => {
    try {
      const response = await api.get(`/documents/download/${id}`, {
        responseType: 'blob',
      });
      const blob = new Blob([response.data]);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Document downloaded successfully');
    } catch (error) {
      alert('Failed to download document');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddDocument = async (e) => {
    e.preventDefault();
    try {
      await api.post('/documents/add', formData);
      showToast('Document added successfully');
      setFormData({
        documentType: '',
        name: '',
        dob: '',
        gender: '',
        aadhaarNumber: '',
        panNumber: '',
        voterId: '',
        ifscCode: '',
        accountNumber: '',
        accountType: '',
      });
      setShowForm(false);
      fetchDocuments();
    } catch (error) {
      setError('Failed to add document');
    }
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
        overflowY: 'auto',
        padding: '90px 20px 40px 20px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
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
          zIndex: 1,
          padding: '2rem',
          maxWidth: '1100px',
          margin: 'auto',
          backdropFilter: 'blur(6px)',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          color: '#fff',
        }}
      >
        <h2 className="fw-bold mb-4">📂 My Documents</h2>

        <button
          className="btn btn-light mb-4 d-flex align-items-center gap-2 fw-semibold"
          onClick={() => setShowForm(!showForm)}
        >
          <FaPlus /> {showForm ? 'Close Form' : 'Add Document'}
        </button>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading && <div className="alert alert-info">Loading documents...</div>}
        {!loading && documents.length === 0 && (
          <div className="alert alert-warning">No documents found.</div>
        )}

        {documents.length > 0 && (
          <div className="table-responsive mb-5">
            <table
              className="table table-hover table-bordered"
              style={{
                background: 'linear-gradient(to right, rgba(0,0,80,0.3), rgba(60,0,100,0.3))',
                color: '#fff',
                borderRadius: '12px',
                overflow: 'hidden',
                backdropFilter: 'blur(4px)',
              }}
            >
              <thead style={{ backgroundColor: 'rgba(0,0,50,0.6)' }}>
                <tr>
                  <th>Document Type</th>
                  <th>Name</th>
                  <th>DOB</th>
                  <th>Gender</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr
                    key={doc.id}
                    style={{
                      transition: 'background 0.3s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td onClick={() => navigate(`/documents/${doc.id}`)} style={{ cursor: 'pointer' }}>{doc.documentType}</td>
                    <td onClick={() => navigate(`/documents/${doc.id}`)} style={{ cursor: 'pointer' }}>{doc.name}</td>
                    <td onClick={() => navigate(`/documents/${doc.id}`)} style={{ cursor: 'pointer' }}>{doc.dob}</td>
                    <td onClick={() => navigate(`/documents/${doc.id}`)} style={{ cursor: 'pointer' }}>{doc.gender}</td>
                    <td style={{ verticalAlign: 'middle' }}>
                      <button
                        className="btn btn-sm"
                        style={{
                          whiteSpace: 'nowrap',
                          padding: '4px 8px',
                          fontWeight: 600,
                          fontSize: '0.85rem',
                          color: '#000',
                          border: '1px solid #000',
                          backgroundColor: '#fff',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(doc.id, `${doc.documentType}_${doc.id}.txt`);
                        }}
                      >
                        <FaDownload style={{ marginRight: '4px' }} />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showForm && (
          <form onSubmit={handleAddDocument} className="p-4 rounded" style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255, 255, 255, 0.2)', color: '#fff' }}>
            <h5 className="mb-3 text-info fw-bold">➕ Add New Document</h5>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label text-white">Document Type</label>
                <select className="form-select" name="documentType" value={formData.documentType} onChange={handleInputChange} required>
                  <option value="">Select</option>
                  <option value="Aadhaar">Aadhaar</option>
                  <option value="PAN">PAN</option>
                  <option value="Voter">Voter</option>
                  <option value="Bank">Bank</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label text-white">Name</label>
                <input type="text" className="form-control" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="col-md-4">
                <label className="form-label text-white">DOB</label>
                <input type="date" className="form-control" name="dob" value={formData.dob} onChange={handleInputChange} required />
              </div>
              <div className="col-md-4">
                <label className="form-label text-white">Gender</label>
                <select className="form-select" name="gender" value={formData.gender} onChange={handleInputChange} required>
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              {formData.documentType === 'Aadhaar' && (
                <div className="col-md-8">
                  <label className="form-label text-white">Aadhaar Number</label>
                  <input type="text" className="form-control" name="aadhaarNumber" value={formData.aadhaarNumber} onChange={handleInputChange} required pattern="\d{12}" title="Aadhaar number must be exactly 12 digits" />
                </div>
              )}
              {formData.documentType === 'PAN' && (
                <div className="col-md-8">
                  <label className="form-label text-white">PAN Number</label>
                  <input type="text" className="form-control" name="panNumber" value={formData.panNumber} onChange={handleInputChange} required pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}" title="PAN format: 5 uppercase letters, 4 digits, 1 uppercase letter (e.g., ABCDE1234F)" />
                </div>
              )}
              {formData.documentType === 'Voter' && (
                <div className="col-md-8">
                  <label className="form-label text-white">Voter ID</label>
                  <input type="text" className="form-control" name="voterId" value={formData.voterId} onChange={handleInputChange} required pattern="[A-Za-z0-9]{10}" title="Voter ID must be 10 alphanumeric characters" />
                </div>
              )}
              {formData.documentType === 'Bank' && (
                <>
                  <div className="col-md-4">
                    <label className="form-label text-white">IFSC Code</label>
                    <input type="text" className="form-control" name="ifscCode" value={formData.ifscCode} onChange={handleInputChange} required pattern="^[A-Z]{4}0[A-Z0-9]{6}$" title="IFSC must be 11 characters (e.g., SBIN0123456)" />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label text-white">Account Number</label>
                    <input type="text" className="form-control" name="accountNumber" value={formData.accountNumber} onChange={handleInputChange} required pattern="\d{12}" title="Account Number must be exactly 12 digits" />
                  </div>
                  {/* <div className="col-md-4">
                    <label className="form-label text-white">Account Type</label>
                    <input type="text" className="form-control" name="accountType" value={formData.accountType} onChange={handleInputChange} required />
                  </div> */}
                  <div className="col-md-4">
                    <label className="form-label text-white">Account Type</label>
                    <select className="form-select" name="accountType" value={formData.accountType} onChange={handleInputChange} required >
                      <option value="">Select</option>
                      <option value="Savings">Savings</option>
                      <option value="Current">Current</option>
                      <option value="Salary">Salary</option>
                      <option value="Fixed Deposit">Fixed Deposit</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            <div className="mt-4 d-flex gap-3">
              <button type="submit" className="btn btn-info fw-semibold text-white px-4">💾 Save Document</button>
              <button type="button" className="btn btn-outline-light fw-semibold px-4" onClick={() => setShowForm(false)}>❌ Cancel</button>
            </div>
          </form>
        )}
      </div>

      {toast && (
        <div
          style={{
            position: 'fixed',
            top: 20,
            right: 20,
            backgroundColor: '#198754',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '6px',
            fontWeight: '700',
            boxShadow: '0 3px 10px rgba(0,0,0,0.25)',
            zIndex: 9999,
            userSelect: 'none',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
