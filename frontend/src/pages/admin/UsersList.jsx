import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import PageWrapper from '../../components/layout/PageWrapper';
import Sidebar from '../../components/layout/Sidebar';
import { adminLinks } from './AdminDashboard';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address' },
    { key: 'role', label: 'Role', render: (val) => <Badge role={val} /> },
    {
      key: 'actions', label: 'Actions', render: (_, row) => (
        <Button variant="ghost" size="sm" onClick={() => setSelectedUser(row)}>View</Button>
      )
    }
  ];

  return (
    <PageWrapper hasSidebar hideNavbar>
      <Sidebar links={adminLinks} />
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-white text-3xl font-bold">Users</h1>
          <p className="text-text-secondary mt-1">Manage system users</p>
        </div>
        <Button onClick={() => navigate('/admin/users/add')}>Add User</Button>
      </div>

      <Table columns={columns} data={users} />

      <Modal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} title="User Details">
        {selectedUser && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-text-secondary">Name</p>
              <p className="text-white font-medium">{selectedUser.name}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Email</p>
              <p className="text-white font-medium">{selectedUser.email}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Address</p>
              <p className="text-white font-medium">{selectedUser.address}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Role</p>
              <div className="mt-1"><Badge role={selectedUser.role} /></div>
            </div>
          </div>
        )}
      </Modal>

    </PageWrapper>
  );
};

export default UsersList;
