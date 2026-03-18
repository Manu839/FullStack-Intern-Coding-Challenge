import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import PageWrapper from '../../components/layout/PageWrapper';
import Sidebar from '../../components/layout/Sidebar';
import { adminLinks } from './AdminDashboard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const AddStore = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [owners, setOwners] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const res = await api.get('/users?role=owner');
        setOwners(res.data.filter(u => u.role === 'owner'));
      } catch(err) {
        console.error(err);
      }
    };
    fetchOwners();
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post('/stores', data);
      toast.success('Store added successfully');
      navigate('/admin/stores');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add store');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper hasSidebar hideNavbar>
      <Sidebar links={adminLinks} />
      
      <div className="mb-8">
        <h1 className="text-white text-3xl font-bold">Add Store</h1>
        <p className="text-text-secondary mt-1">Register a new store</p>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Store Name" {...register('name', { required: true })} error={errors.name?.message} />
          <Input label="Email" type="email" {...register('email', { required: true })} error={errors.email?.message} />
          <Input label="Address" {...register('address', { required: true })} error={errors.address?.message} />
          
          <div className="flex flex-col mb-4">
            <label className="text-sm text-text-secondary mb-1.5">Owner (Optional)</label>
            <select 
              {...register('ownerId')}
              className="bg-surface-elevated border border-border rounded-lg px-4 py-2 text-text-primary focus:outline-none focus:border-primary transition-colors"
            >
              <option value="">-- No Owner --</option>
              {owners.map(o => (
                <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="ghost" onClick={() => navigate('/admin/stores')}>Cancel</Button>
            <Button type="submit" loading={loading}>Add Store</Button>
          </div>
        </form>
      </div>
    </PageWrapper>
  );
};

export default AddStore;
