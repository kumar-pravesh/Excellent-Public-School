import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import toast, { Toaster } from 'react-hot-toast';
import { Trash2, Pencil, Plus, Pin } from 'lucide-react';

const emptyForm = { title: '', content: '', category: 'general', is_pinned: false };

const AdminNotices = () => {
  const [notices, setNotices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchNotices = async () => {
    try {
      const { data } = await api.get('/notices');
      setNotices(data);
    } catch { toast.error('Failed to load notices.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchNotices(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/notices/${editing}`, form);
        toast.success('Notice updated!');
      } else {
        await api.post('/notices', form);
        toast.success('Notice created!');
      }
      setForm(emptyForm); setEditing(null); setShowForm(false);
      fetchNotices();
    } catch (err) { toast.error(err.response?.data?.error || 'Error saving notice.'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this notice?')) return;
    try {
      await api.delete(`/notices/${id}`);
      toast.success('Deleted!');
      fetchNotices();
    } catch { toast.error('Delete failed.'); }
  };

  const startEdit = (n) => {
    setForm({ title: n.title, content: n.content, category: n.category, is_pinned: n.is_pinned });
    setEditing(n.id); setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <Toaster position="top-right" />
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Notices</h2>
        <button onClick={() => { setShowForm(!showForm); setEditing(null); setForm(emptyForm); }}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-900 transition-colors">
          <Plus size={18} /> Add Notice
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8 space-y-4">
          <h3 className="font-bold text-gray-700 text-lg">{editing ? 'Edit Notice' : 'New Notice'}</h3>
          <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
            placeholder="Notice Title" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
          <textarea required rows={4} value={form.content} onChange={e => setForm({...form, content: e.target.value})}
            placeholder="Notice content..." className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
          <div className="flex flex-wrap gap-4">
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
              className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-white">
              {['general','exam','event','circular'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.is_pinned} onChange={e => setForm({...form, is_pinned: e.target.checked})} className="w-4 h-4" />
              <span className="text-sm font-medium text-gray-600">Pin to top</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-900 transition-colors">{editing ? 'Update' : 'Create'}</button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); setForm(emptyForm); }}
              className="bg-gray-100 text-gray-600 px-6 py-2.5 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <div className="text-center py-16 text-gray-400">Loading...</div> : (
        <div className="space-y-4">
          {notices.length === 0 && <p className="text-center text-gray-400 py-16">No notices yet. Add one above!</p>}
          {notices.map(n => (
            <div key={n.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  {n.is_pinned && <Pin size={14} className="text-accent" />}
                  <span className="text-xs font-bold uppercase bg-blue-50 text-primary px-2 py-0.5 rounded-full">{n.category}</span>
                  <span className="text-xs text-gray-400">{new Date(n.created_at).toLocaleDateString('en-IN')}</span>
                </div>
                <h4 className="font-bold text-gray-800 mb-1">{n.title}</h4>
                <p className="text-gray-500 text-sm line-clamp-2">{n.content}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => startEdit(n)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(n.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminNotices;
