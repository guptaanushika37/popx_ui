import React from 'react';
import './Input.css';

const Input = ({ label, type = 'text', value, onChange, placeholder, required = false, error, name }) => {
  return (
    <div className={`input-group ${error ? 'has-error' : ''}`}>
      <div className="input-field-wrapper">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder || ' '}
          required={required}
          className="input-field"
        />
        <label htmlFor={name} className="input-label">
          {label} {required && <span className="required-star">*</span>}
        </label>
      </div>
      {error && <span className="input-error-msg">{error}</span>}
    </div>
  );
};

export default Input;
