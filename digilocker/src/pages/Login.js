// import React, { useState } from 'react';
// import api from '../api/api';
// import { useNavigate, Link } from 'react-router-dom';
// import { FaEye, FaEyeSlash, FaHome, FaLock, FaEnvelope } from 'react-icons/fa';
// import { motion } from 'framer-motion';

// function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [msg, setMsg] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const navigate = useNavigate();

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     setMsg('');
//     setLoading(true);

//     try {
//       const res = await api.post('/auth/login', { email, password });
//       localStorage.setItem('token', res.data.token);
//       setShowSuccess(true);
//       setTimeout(() => {
//         setShowSuccess(false);
//         navigate('/dashboard');
//       }, 2000);
//     } catch (err) {
//       const errorMsg =
//         err.response?.data?.message || err.response?.data || 'Login failed';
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
//         <FaLock className="floating-icon" style={{ top: '10%', left: '8%', fontSize: '2.5rem', color: '#0dcaf0' }} />
//         <FaEnvelope className="floating-icon" style={{ bottom: '10%', right: '6%', fontSize: '2.5rem', color: '#ffc107' }} />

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

//         {/* Login Form */}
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
//           <h2
//             className="text-center mb-4 fw-bold"
//             style={{ color: '#fff', textAlign: 'center' }}
//           >
//             🔐 Secure Login
//           </h2>

//           <form onSubmit={onSubmit}>
//             <div className="form-group mb-4">
//               <label style={{ color: '#eee' }}>Email</label>
//               <input
//                 type="email"
//                 className="form-control form-control-lg"
//                 placeholder="you@example.com"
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

//             <div className="form-group mb-4 position-relative">
//               <label style={{ color: '#eee' }}>Password</label>
//               <input
//                 type={showPassword ? 'text' : 'password'}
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
//               <span
//                 onClick={() => setShowPassword(!showPassword)}
//                 style={{
//                   position: 'absolute',
//                   right: 15,
//                   top: '60%',
//                   transform: 'translateY(-50%)',
//                   cursor: 'pointer',
//                   color: '#ccc',
//                 }}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </span>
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
//               {loading ? 'Logging in...' : 'Login'}
//             </button>
//           </form>

//           <div className="text-center mt-4">
//             <small>
//               Don't have an account?{' '}
//               <Link
//                 to="/register"
//                 className="text-decoration-none fw-semibold"
//                 style={{ color: '#0dcaf0' }}
//               >
//                 Register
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

//         {/* Toast Success */}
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
//             ✅ Login Successful!
//           </motion.div>
//         )}
//       </div>
//     </>
//   );
// }

// export default Login;

import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaHome, FaLock, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setLoading(true);

    try {
      await api.post('/auth/login', { email, password });
      navigate('/verify-otp', { state: { email } });
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || err.response?.data || 'Login failed';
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
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            zIndex: 0,
          }}
        />
        <FaLock className="floating-icon" style={{ top: '10%', left: '8%', fontSize: '2.5rem', color: '#0dcaf0' }} />
        <FaEnvelope className="floating-icon" style={{ bottom: '10%', right: '6%', fontSize: '2.5rem', color: '#ffc107' }} />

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
            🔐 Secure Login
          </h2>

          <form onSubmit={onSubmit}>
            <div className="form-group mb-4">
              <label style={{ color: '#eee' }}>Email</label>
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="you@example.com"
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

            <div className="form-group mb-4 position-relative">
              <label style={{ color: '#eee' }}>Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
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
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 15,
                  top: '60%',
                  transform: 'translateY(-50%)',
                  cursor: 'pointer',
                  color: '#ccc',
                }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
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
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="text-center mt-4">
            <small>
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-decoration-none fw-semibold"
                style={{ color: '#0dcaf0' }}
              >
                Register
              </Link>
            </small>
          </div>

          {msg && (
            <div className="alert alert-danger mt-3 text-center p-2" role="alert">
              {msg}
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
}

export default Login;
