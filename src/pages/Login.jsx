import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header/Header';
import Input from '../components/Input/Input';
import Button from '../components/Button/Button';
import '../styles/components.css';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.email || !formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);

      console.log('Login data:', formData);
      const options = {
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
          },
        }
        let response = await fetch('http://localhost:3000/api/auth/login', options);
        const data = await response.json()
        if (data.token) {
          localStorage.setItem('token', data.token);
          navigate('/products');
        }

    } catch (error) {
      console.error('Login failed:', error);
      setErrors({ api: 'Invalid email or password' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <Header />

      <div className="form-container form-container--login">
        <div className="login-brand">
          <div className="login-brand__text">
            <span>FITZDO</span>
            <span className="login-brand__pipe" aria-hidden="true">|</span>
            <span className="login-brand__circle">Circle</span>
          </div>
        </div>

        <div className="login-panel">
          <h1 className="login-title">Login to your Account</h1>

          <form onSubmit={handleSubmit}>
            <Input
              label={
                <span>
                  Email - ID<span className="required-asterisk">*</span>
                </span>
              }
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Your Email - ID"
              error={errors.email}
            />

            <Input
              label={
                <span>
                  Enter Your Password<span className="required-asterisk">*</span>
                </span>
              }
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter Your Password"
              error={errors.password}
            />

            {errors.api && (
              <p className="input-error">{errors.api}</p>
            )}

            <Button
              type="submit"
              variant="primary"
              className="btn-login"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
