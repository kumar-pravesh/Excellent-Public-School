import React, { useEffect, useState } from 'react';
import { Users, Bell, Image, CreditCard, MessageSquare, TrendingUp } from 'lucide-react';
import api from '../../services/api';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-5">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>
      <Icon size={26} className="text-white" />
    </div>
    <div>
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-3xl font-bold text-gray-800">{value ?? '—'}</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [notices, gallery, admissions, messages, fees] = await Promise.all([
          api.get('/notices'),
          api.get('/gallery'),
          api.get('/admissions'),
          api.get('/contact'),
          api.get('/fees'),
        ]);
        const totalFeesAmount = fees.data.reduce((sum, p) => sum + (p.status === 'paid' ? p.amount : 0), 0);
        setStats({
          notices: notices.data.length,
          gallery: gallery.data.length,
          admissions: admissions.data.length,
          messages: messages.data.filter(m => !m.is_read).length,
          payments: fees.data.filter(f => f.status === 'paid').length,
          revenue: `₹${(totalFeesAmount / 100).toLocaleString('en-IN')}`,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { icon: Bell, label: 'Total Notices', value: stats.notices, color: 'bg-blue-500' },
    { icon: Image, label: 'Gallery Images', value: stats.gallery, color: 'bg-purple-500' },
    { icon: Users, label: 'Admission Applications', value: stats.admissions, color: 'bg-yellow-500' },
    { icon: MessageSquare, label: 'Unread Messages', value: stats.messages, color: 'bg-red-500' },
    { icon: CreditCard, label: 'Successful Payments', value: stats.payments, color: 'bg-green-500' },
    { icon: TrendingUp, label: 'Total Revenue', value: stats.revenue, color: 'bg-teal-500' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Dashboard Overview</h2>
      <p className="text-gray-500 mb-8">Live data from your school database.</p>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 animate-pulse h-28 border border-gray-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {cards.map((c) => <StatCard key={c.label} {...c} />)}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
