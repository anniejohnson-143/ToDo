import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './VerifyEmail.css';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const { verifyEmail } = useAuth();
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    console.log('Verification token from URL:', token);
    
    if (token) {
      verifyEmail(token)
        .then(() => {
          setStatus('success');
          setMessage('Email verified successfully! You can now log in to your account.');
        })
        .catch((error) => {
          console.error('Verification error:', error);
          setStatus('error');
          setMessage(error.response?.data?.message || 'Email verification failed. Please try again.');
        });
    } else {
      setStatus('error');
      setMessage('Invalid verification link.');
    }
  }, [searchParams, verifyEmail]);

  return (
    <div className="verify-email">
      <div className="verify-card">
        <div className="verify-icon">
          {status === 'verifying' && '⏳'}
          {status === 'success' && '✅'}
          {status === 'error' && '❌'}
        </div>
        
        <h2>
          {status === 'verifying' && 'Verifying Email...'}
          {status === 'success' && 'Email Verified!'}
          {status === 'error' && 'Verification Failed'}
        </h2>
        
        <p className="verify-message">{message}</p>
        
        {status === 'success' && (
          <Link to="/login" className="login-link">
            Go to Login
          </Link>
        )}
        
        {status === 'error' && (
          <div className="error-actions">
            <Link to="/register" className="register-link">
              Register Again
            </Link>
            <Link to="/" className="home-link">
              Go Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
