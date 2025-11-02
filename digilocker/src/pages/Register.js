// import React, { useState, useEffect } from 'react';
// import api from '../api/api';
// import { useNavigate, Link } from 'react-router-dom';
// import { FaHome, FaUserPlus, FaKey } from 'react-icons/fa';
// import { motion } from 'framer-motion';

// function Register() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [msg, setMsg] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     document.body.style.overflow = 'hidden';
//     return () => {
//       document.body.style.overflow = 'auto';
//     };
//   }, []);

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     setMsg('');

//     if (password !== confirmPassword) {
//       setMsg("Passwords don't match");
//       return;
//     }

//     setLoading(true);

//     try {
//       await api.post('/auth/register', { email, password });
//       setShowSuccess(true);
//       setTimeout(() => {
//         setShowSuccess(false);
//         navigate('/login');
//       }, 3000);
//     } catch (err) {
//       const errorMsg =
//         err.response?.data?.message || err.response?.data || 'Registration failed';
//       setMsg(errorMsg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <style>{`
//         html, body, #root {
//           margin: 0;
//           padding: 0;
//           height: 100%;
//           width: 100%;
//           overflow: hidden;
//           font-family: 'Segoe UI', sans-serif;
//         }
//         .floating-icon {
//           position: absolute;
//           animation: float 6s ease-in-out infinite;
//         }
//         @keyframes float {
//           0% { transform: translateY(0); }
//           50% { transform: translateY(-15px); }
//           100% { transform: translateY(0); }
//         }
//       `}</style>

//       <div
//         style={{
//           height: '100vh',
//           width: '100vw',
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1950&q=80')",
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           backgroundRepeat: 'no-repeat',
//           position: 'relative',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           color: 'white',
//         }}
//       >
//         {/* Dark Overlay */}
//         <div
//           style={{
//             position: 'absolute',
//             inset: 0,
//             backgroundColor: 'rgba(0, 0, 0, 0.6)',
//             zIndex: 0,
//           }}
//         />

//         {/* Floating Icons */}
//         <FaUserPlus className="floating-icon" style={{ top: '10%', left: '8%', fontSize: '2.5rem', color: '#0dcaf0' }} />
//         <FaKey className="floating-icon" style={{ bottom: '10%', right: '6%', fontSize: '2.5rem', color: '#ffc107' }} />

//         {/* Home Button */}
//         <Link
//           to="/"
//           style={{
//             position: 'absolute',
//             top: 20,
//             right: 20,
//             zIndex: 2,
//             backgroundColor: '#ffffffcc',
//             color: '#333',
//             padding: '8px 16px',
//             borderRadius: '8px',
//             textDecoration: 'none',
//             fontWeight: 'bold',
//             boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
//           }}
//         >
//           <FaHome /> Home
//         </Link>

//         {/* Animated Form */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.6 }}
//           style={{
//             zIndex: 1,
//             padding: '2.5rem',
//             width: '100%',
//             maxWidth: '440px',
//             backdropFilter: 'blur(12px)',
//             backgroundColor: 'rgba(255, 255, 255, 0.1)',
//             border: '1px solid rgba(255,255,255,0.2)',
//             borderRadius: '20px',
//             boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
//           }}
//         >
//           <h2 className="text-center mb-4 fw-bold" style={{ color: '#fff' }}>
//             📝 Create Account
//           </h2>

//           <form onSubmit={onSubmit}>
//             <div className="form-group mb-3">
//               <label style={{ color: '#eee' }}>Email</label>
//               <input
//                 type="email"
//                 className="form-control form-control-lg"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 disabled={loading}
//                 style={{
//                   backgroundColor: 'rgba(255,255,255,0.15)',
//                   color: '#fff',
//                   border: '1px solid #ccc',
//                 }}
//               />
//             </div>

//             <div className="form-group mb-3">
//               <label style={{ color: '#eee' }}>Password</label>
//               <input
//                 type="password"
//                 className="form-control form-control-lg"
//                 placeholder="Enter password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 disabled={loading}
//                 style={{
//                   backgroundColor: 'rgba(255,255,255,0.15)',
//                   color: '#fff',
//                   border: '1px solid #ccc',
//                 }}
//               />
//             </div>

//             <div className="form-group mb-4">
//               <label style={{ color: '#eee' }}>Confirm Password</label>
//               <input
//                 type="password"
//                 className="form-control form-control-lg"
//                 placeholder="Confirm password"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 required
//                 disabled={loading}
//                 style={{
//                   backgroundColor: 'rgba(255,255,255,0.15)',
//                   color: '#fff',
//                   border: '1px solid #ccc',
//                 }}
//               />
//             </div>

//             <button
//               type="submit"
//               className="btn btn-outline-light w-100 btn-lg"
//               disabled={loading}
//               style={{
//                 borderRadius: '12px',
//                 fontWeight: 'bold',
//                 letterSpacing: '0.5px',
//               }}
//             >
//               {loading ? 'Registering...' : 'Register'}
//             </button>
//           </form>

//           <div className="text-center mt-4">
//             <small>
//               Already have an account?{' '}
//               <Link
//                 to="/login"
//                 className="text-decoration-none fw-semibold"
//                 style={{ color: '#0dcaf0' }}
//               >
//                 Login
//               </Link>
//             </small>
//           </div>

//           {msg && (
//             <div
//               className="alert alert-danger mt-3 text-center p-2"
//               role="alert"
//             >
//               {msg}
//             </div>
//           )}
//         </motion.div>

//         {/* Success Toast */}
//         {showSuccess && (
//           <motion.div
//             initial={{ opacity: 0, y: -30 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             style={{
//               position: 'fixed',
//               top: '20px',
//               right: '20px',
//               backgroundColor: '#28a745',
//               color: 'white',
//               padding: '12px 20px',
//               borderRadius: '6px',
//               boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)',
//               fontWeight: 'bold',
//               zIndex: 9999,
//             }}
//           >
//             ✅ Registered Successfully!
//           </motion.div>
//         )}
//       </div>
//     </>
//   );
// }

// export default Register;

import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { FaHome, FaUserPlus, FaKey } from 'react-icons/fa';
import { motion } from 'framer-motion';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg('');

    if (password !== confirmPassword) {
      setMsg("Passwords don't match");
      return;
    }

    setLoading(true);

    try {
      await api.post('/auth/register', { email, password });
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        navigate('/login');
      }, 2000);
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || err.response?.data || 'Registration failed';
      setMsg(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        html, body, #root {
          margin: 0;
          padding: 0;
          height: 100%;
          width: 100%;
          overflow: hidden;
          font-family: 'Segoe UI', sans-serif;
        }
        .floating-icon {
          position: absolute;
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0); }
        }
      `}</style>

      <div
        style={{
          height: '100vh',
          width: '100vw',
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1950&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      >
        {/* Dark Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            zIndex: 0,
          }}
        />

        {/* Floating Icons */}
        <FaUserPlus className="floating-icon" style={{ top: '10%', left: '8%', fontSize: '2.5rem', color: '#0dcaf0' }} />
        <FaKey className="floating-icon" style={{ bottom: '10%', right: '6%', fontSize: '2.5rem', color: '#ffc107' }} />

        {/* Home Button */}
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

        {/* Animated Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          style={{
            zIndex: 1,
            padding: '2.5rem',
            width: '100%',
            maxWidth: '440px',
            backdropFilter: 'blur(12px)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '20px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          }}
        >
          <h2 className="text-center mb-4 fw-bold" style={{ color: '#fff' }}>
            📝 Create Account
          </h2>

          <form onSubmit={onSubmit}>
            <div className="form-group mb-3">
              <label style={{ color: '#eee' }}>Email</label>
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  color: '#fff',
                  border: '1px solid #ccc',
                }}
              />
            </div>

            <div className="form-group mb-3">
              <label style={{ color: '#eee' }}>Password</label>
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  color: '#fff',
                  border: '1px solid #ccc',
                }}
              />
            </div>

            <div className="form-group mb-4">
              <label style={{ color: '#eee' }}>Confirm Password</label>
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  color: '#fff',
                  border: '1px solid #ccc',
                }}
              />
            </div>

            <button
              type="submit"
              className="btn btn-outline-light w-100 btn-lg"
              disabled={loading}
              style={{
                borderRadius: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.5px',
              }}
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>

          <div className="text-center mt-4">
            <small>
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-decoration-none fw-semibold"
                style={{ color: '#0dcaf0' }}
              >
                Login
              </Link>
            </small>
          </div>

          {msg && (
            <div
              className="alert alert-danger mt-3 text-center p-2"
              role="alert"
            >
              {msg}
            </div>
          )}
        </motion.div>

        {/* Success Toast */}
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              backgroundColor: '#28a745',
              color: 'white',
              padding: '12px 20px',
              borderRadius: '6px',
              boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)',
              fontWeight: 'bold',
              zIndex: 9999,
            }}
          >
            ✅ Registered Successfully!
          </motion.div>
        )}
      </div>
    </>
  );
}

export default Register;
