import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'No'
  });
  
  const [error, setError] = useState('');

  // Validation: Required fields check
  const isFormValid = 
    formData.name.trim() !== '' && 
    formData.phone.trim() !== '' && 
    formData.email.trim() !== '' && 
    formData.password.trim() !== '';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleRadioChange = (e) => {
    setFormData(prev => ({ ...prev, agency: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password should be at least 6 characters');
      return;
    }

    const { success, message } = register(formData);
    
    if (success) {
      // Auto-login implies routing straight to profile
      navigate('/profile', { replace: true });
    } else {
      setError(message);
    }
  };

  return (
    <div className="page-container animated-page">
      <div className="signup-header">
        <h1 className="title">Create your PopX account</h1>
      </div>
      
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-inputs-scrollable">
          <Input 
            name="name" label="Full Name" required value={formData.name} onChange={handleChange}
          />
          <Input 
            name="phone" label="Phone number" required value={formData.phone} onChange={handleChange}
          />
          <Input 
            name="email" label="Email address" type="email" required value={formData.email} onChange={handleChange}
          />
          <Input 
            name="password" label="Password" type="password" required value={formData.password} onChange={handleChange}
          />
          <Input 
            name="company" label="Company name" value={formData.company} onChange={handleChange}
          />
          
          <div className="radio-group-container">
            <label className="radio-group-label">Are you an Agency? <span className="required-star">*</span></label>
            <div className="radio-options">
              <label className="radio-option">
                <input type="radio" name="agency" value="Yes" checked={formData.agency === 'Yes'} onChange={handleRadioChange} />
                <span className="radio-custom"></span> Yes
              </label>
              <label className="radio-option">
                <input type="radio" name="agency" value="No" checked={formData.agency === 'No'} onChange={handleRadioChange} />
                <span className="radio-custom"></span> No
              </label>
            </div>
          </div>
          
          {error && <div className="form-error">{error}</div>}
        </div>
        
        <div className="form-actions form-actions-bottom">
          <Button 
            type="submit"
            variant="primary" 
            fluid 
            disabled={!isFormValid}
            className={!isFormValid ? 'btn-disabled-primary' : ''}
          >
            Create Account
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
