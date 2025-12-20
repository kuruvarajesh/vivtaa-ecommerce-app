import React from 'react';
import '../../../src/styles/components.css';

const Input = React.forwardRef(
  ({ label, error, rightElement, className = '', ...props }, ref) => {
    return (
      <div className="input-container">
        <label className="input-label">{label}</label>

        <div className="input-wrapper">
          <input
            ref={ref}
            className={`input-field ${
              rightElement ? 'input-field--with-right' : ''
            } ${error ? 'input-field-error' : ''} ${className}`}
            {...props}
          />

          {rightElement ? (
            <div className="input-right">{rightElement}</div>
          ) : null}
        </div>

        {error && <p className="input-error">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
