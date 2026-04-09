import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Welcome.css';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container animated-page welcome-container">
      <div className="welcome-content">
        <h1 className="title">Welcome to PopX</h1>
        <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        
        <div className="welcome-actions">
          <Button 
            variant="primary" 
            fluid 
            onClick={() => navigate('/signup')}
          >
            Create Account
          </Button>
          <Button 
            variant="secondary" 
            fluid 
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
