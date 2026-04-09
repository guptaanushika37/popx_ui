import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [error, setError] = useState('');

  const isFormValid = formData.email.trim() !== '' && formData.password.trim() !== '';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    const { success, message } = login(formData.email, formData.password);
    
    if (success) {
      navigate('/profile', { replace: true });
    } else {
      setError(message);
    }
  };

  return (
    <div className="page-container animated-page">
      <div className="login-header">
        <h1 className="title">Signin to your PopX account</h1>
        <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      </div>
      
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-inputs">
          <Input 
            name="email"
            label="Email Address" 
            type="email" 
            value={formData.email}
            onChange={handleChange}
          />
          <Input 
            name="password"
            label="Password" 
            type="password" 
            value={formData.password}
            onChange={handleChange}
          />
          {error && <div className="form-error">{error}</div>}
        </div>
        
        <div className="form-actions">
          <Button 
            type="submit"
            variant="secondary" 
            fluid 
            disabled={!isFormValid}
            className={isFormValid ? 'btn-active' : ''}
          >
            Login
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Login;
