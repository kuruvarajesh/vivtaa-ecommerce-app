import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header/Header';
import Input from '../components/Input/Input';
import Button from '../components/Button/Button';
import '../styles/components.css';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      console.log('Login data:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Store token
      localStorage.setItem('token', 'dummy-jwt-token');

      // Redirect
      navigate('/');
    } catch (error) {
      console.error('Login failed:', error);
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

          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              label={
                <span>
                  Email - ID<span className="required-asterisk">*</span>
                </span>
              }
              type="email"
              placeholder="Enter Your Email - ID"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label={
                <span>
                  Enter Your Password<span className="required-asterisk">*</span>
                </span>
              }
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter Your Password"
              error={errors.password?.message}
              {...register('password')}
            />

            <Button
              type="submit"
              variant="primary"
              className="btn-login"
              isLoading={isSubmitting}
            >
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
