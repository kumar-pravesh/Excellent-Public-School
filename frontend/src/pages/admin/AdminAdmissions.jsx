import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import toast, { Toaster } from 'react-hot-toast';

const statusColor = {
  pending: 'bg-yellow-100 text-yellow-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

const AdminAdmissions = () => {
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try { const { data } = await api.get('/admissions'); setAdmissions(data); }
    catch { toast.error('Failed to load admissions.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/admissions/${id}/status`, { status });
      toast.success(`Status updated to ${status}`);
      fetchData();
    } catch { toast.error('Update failed.'); }
  };

  return (
    <div>
      <Toaster position="top-right" />
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Admission Applications</h2>

      {loading ? <div className="text-center py-16 text-gray-400">Loading...</div> : (
        <div className="space-y-4">
          {admissions.length === 0 && <p className="text-center text-gray-400 py-16">No applications yet.</p>}
          {admissions.map(a => (
            <div key={a.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{a.student_name}</h4>
                  <p className="text-gray-500 text-sm">Applying for <strong>Class {a.class_applying}</strong> · DOB: {a.dob ? new Date(a.dob).toLocaleDateString('en-IN') : '—'}</p>
                  <p className="text-gray-500 text-sm mt-1">Parent: <strong>{a.parent_name}</strong> · {a.phone} · {a.email}</p>
                  {a.prev_school && <p className="text-gray-400 text-sm mt-1">Previous School: {a.prev_school}</p>}
                  <p className="text-gray-400 text-xs mt-2">{new Date(a.created_at).toLocaleString('en-IN')}</p>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full capitalize ${statusColor[a.status]}`}>{a.status}</span>
                  <select
                    value={a.status}
                    onChange={e => updateStatus(a.id, e.target.value)}
                    className="text-sm px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="accepted">Accept</option>
                    <option value="rejected">Reject</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminAdmissions;
