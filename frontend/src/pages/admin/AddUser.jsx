import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import PageWrapper from '../../components/layout/PageWrapper';
import Sidebar from '../../components/layout/Sidebar';
import { adminLinks } from './AdminDashboard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const AddUser = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const role = watch('role');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post('/users', data);
      toast.success('User added successfully');
      navigate('/admin/users');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper hasSidebar hideNavbar>
      <Sidebar links={adminLinks} />
      
      <div className="mb-8">
        <h1 className="text-white text-3xl font-bold">Add User</h1>
        <p className="text-text-secondary mt-1">Create a new system user</p>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Name" {...register('name', { required: 'Name is required' })} error={errors.name?.message} />
          <Input label="Email" type="email" {...register('email', { required: 'Email is required' })} error={errors.email?.message} />
          <Input label="Address" {...register('address', { required: 'Address is required' })} error={errors.address?.message} />
          <Input label="Password" type="password" {...register('password', { required: 'Password is required' })} error={errors.password?.message} />
          
          <div className="flex flex-col mb-4">
            <label className="text-sm text-text-secondary mb-1.5">Role</label>
            <select 
              {...register('role', { required: true })}
              className="bg-surface-elevated border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:border-primary transition-colors"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="owner">Owner</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="ghost" onClick={() => navigate('/admin/users')}>Cancel</Button>
            <Button type="submit" loading={loading}>Add User</Button>
          </div>
        </form>
      </div>
    </PageWrapper>
  );
};

export default AddUser;
