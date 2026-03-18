import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const registerSchema = z.object({
  name: z.string().min(20, 'Name must be at least 20 characters').max(60, 'Name must be max 60 characters'),
  email: z.string().email('Invalid email address'),
  address: z.string().max(400, 'Address must be under 400 characters'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(16, 'Password must be max 16 characters')
    .regex(/[A-Z]/, 'Must contain at least 1 uppercase letter')
    .regex(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/, 'Must contain at least 1 special character'),
  role: z.enum(['admin', 'user', 'owner']).default('user'),
});

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post('/auth/register', data);
      toast.success('Registration successful. Please login.', {
        style: { background: '#22C55E', color: '#fff' }
      });
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed', {
        style: { background: '#EF4444', color: '#fff' }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-surface border border-border rounded-xl p-8 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="text-center mb-8">
          <h1 className="text-primary font-bold text-3xl tracking-tight mb-2">RateStore</h1>
          <h2 className="text-white text-2xl font-semibold">Create account</h2>
          <p className="text-text-secondary mt-1">Sign up for a new account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Name"
            type="text"
            placeholder="John Doe Organization or Similar"
            {...register('name')}
            error={errors.name?.message}
          />

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            {...register('email')}
            error={errors.email?.message}
          />

          <Input
            label="Address"
            type="text"
            placeholder="123 Main Street, City"
            {...register('address')}
            error={errors.address?.message}
          />
          
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            {...register('password')}
            error={errors.password?.message}
          />

          <div className="flex flex-col space-y-1.5 pt-1">
            <label className="text-sm font-medium text-text-primary">Role</label>
            <select
              {...register('role')}
              className="w-full px-4 py-2.5 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary transition-all duration-200"
            >
              <option value="user">Normal User</option>
              <option value="owner">Store Owner</option>
              <option value="admin">System Administrator</option>
            </select>
            {errors.role && <p className="text-danger text-xs mt-1">{errors.role.message}</p>}
          </div>

          <Button type="submit" loading={loading} className="w-full mt-4">
            Create Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:text-primary-hover font-medium transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
