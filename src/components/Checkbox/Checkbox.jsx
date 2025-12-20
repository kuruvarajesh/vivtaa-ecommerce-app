import React from 'react';
import '../../../src/styles/components.css';

const Checkbox = ({ label, error, className = '', ...props }) => {
  return (
    <div className="checkbox-container">
      <label className="checkbox-label">
        <div className="flex items-center h-5">
          <input
            type="checkbox"
            className={`checkbox-input ${error ? 'input-field-error' : ''} ${className}`}
            {...props}
          />
        </div>
        <div className="checkbox-text">
          {label}
          {error && <p className="input-error">{error}</p>}
        </div>
      </label>
    </div>
  );
};

export default Checkbox;
