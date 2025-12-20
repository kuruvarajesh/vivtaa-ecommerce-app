import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import Header from '../components/Header/Header';
import Input from '../components/Input/Input';
import Button from '../components/Button/Button';
import Checkbox from '../components/Checkbox/Checkbox';
import '../styles/components.css';

const Register = () => {
  const navigate = useNavigate();
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'You must accept the terms and conditions';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);


      try {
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
        let response = await fetch('http://localhost:3000/api/auth/register', options);
        const data = await response.json()
        if (data.message ==="User registered successfully") {
          console.log('Registration data:', formData);
          navigate('/login');
        }
        else if(data.message === "User already exists Do Login In") setErrors((pre) => ({...pre, exist: data.message}))

      } catch (error) {
        setErrors({
          api: error.response?.data?.message || 'Registration failed',
        });
      }

    } catch (error) {
      console.error('Registration failed:', error);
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
          <h1 className="login-title">Register Account Here</h1>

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
              placeholder="Create Your Email - ID"
              error={errors.email}
            />

            <Input
              label={
                <span>
                  Enter Your Password<span className="required-asterisk">*</span>
                </span>
              }
              type={showConfirmPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter Your Password"
              error={errors.password}
              rightElement={
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </button>
              }
            />

            <Input
              label={
                <span>
                  Confirm Password<span className="required-asterisk">*</span>
                </span>
              }
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Your Password"
              error={errors.confirmPassword}
            />

            <div className="login-options">
              <Checkbox
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                error={errors.acceptTerms}
                label={
                  <span>
                    By continuing, I agree to FITZDO's{' '}
                    <a href="#" className="login-link">Privacy Policy</a>{' '}
                    and{' '}
                    <a href="#" className="login-link">Terms of Use</a>
                  </span>
                }
              />
            </div>

            <Button
              type="submit"
              className="login-submitButton"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Registering...' : 'Register'}
            </Button>
          </form>
            {errors?.exist && <p className="input-error">{errors?.exist}</p>}
          <div className="form-footer">
            <span>Already have an account?</span>
            <Link to="/login" className="form-link">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
