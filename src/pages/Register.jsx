import { useState } from 'react';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';

import Header from '../components/Header/Header';
import Input from '../components/Input/Input';
import Button from '../components/Button/Button';
import Checkbox from '../components/Checkbox/Checkbox';
import '../styles/components.css';

const registerSchema = z
  .object({
    email: z.string().email('Please enter a valid email address'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/,
        'Password must contain at least one uppercase letter, one lowercase letter, and one number'
      ),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: 'You must accept the terms and conditions',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

const Register = () => {
  const navigate = useNavigate();
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      acceptTerms: false,
    },
  });

  const onSubmit = async (data) => {
    try {
      console.log('Registration data:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate('/login');
    } catch (error) {
      console.error('Registration failed:', error);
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

          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              label={
                <span>
                  Email - ID<span className="required-asterisk">*</span>
                </span>
              }
              type="email"
              placeholder="Create Your Email - ID"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label={
                <span>
                  Enter Your Password<span className="required-asterisk">*</span>
                </span>
              }
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Enter Your Password"
              error={errors.password?.message}
              {...register('password')}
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
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm Your Password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <div className="login-options">
              <Checkbox
                label={
                  <span>
                    By continuing, I agree to FITZDO's{' '}
                    <a href="#" className="login-link">Privacy Policy</a>{' '}
                    and{' '}
                    <a href="#" className="login-link">Terms of Use</a>
                  </span>
                }
                error={errors.acceptTerms?.message}
                {...register('acceptTerms')}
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
