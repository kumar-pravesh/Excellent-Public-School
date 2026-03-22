import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import toast, { Toaster } from 'react-hot-toast';
import { Trash2, Pencil, Plus } from 'lucide-react';

const emptyForm = { level: 'primary', class_range: '', subject: '', description: '', sort_order: 0 };

const AdminCurriculum = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchItems = async () => {
    try { const { data } = await api.get('/curriculum'); setItems(data); }
    catch { toast.error('Failed to load curriculum.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await api.put(`/curriculum/${editing}`, form); toast.success('Updated!'); }
      else { await api.post('/curriculum', form); toast.success('Entry added!'); }
      setForm(emptyForm); setEditing(null); setShowForm(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.error || 'Error.'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this entry?')) return;
    try { await api.delete(`/curriculum/${id}`); toast.success('Deleted!'); fetchItems(); }
    catch { toast.error('Delete failed.'); }
  };

  const levelColor = { primary: 'bg-green-100 text-green-700', middle: 'bg-blue-100 text-blue-700', secondary: 'bg-purple-100 text-purple-700' };

  return (
    <div>
      <Toaster position="top-right" />
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Curriculum</h2>
        <button onClick={() => { setShowForm(!showForm); setEditing(null); setForm(emptyForm); }}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-900 transition-colors">
          <Plus size={18} /> Add Entry
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8 space-y-4">
          <h3 className="font-bold text-gray-700">{editing ? 'Edit Entry' : 'New Curriculum Entry'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select value={form.level} onChange={e => setForm({...form, level: e.target.value})}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-white">
              {['primary','middle','secondary'].map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <input required value={form.class_range} onChange={e => setForm({...form, class_range: e.target.value})}
              placeholder="Class Range (e.g. I - V)" className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <input required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
            placeholder="Subject Name" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
          <textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})}
            placeholder="Description (optional)" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
          <input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: parseInt(e.target.value)})}
            placeholder="Sort order (0 = first)" className="w-32 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
          <div className="flex gap-3">
            <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-900 transition-colors">{editing ? 'Update' : 'Add'}</button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); setForm(emptyForm); }}
              className="bg-gray-100 text-gray-600 px-6 py-2.5 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <div className="text-center py-16 text-gray-400">Loading...</div> : (
        <div className="space-y-3">
          {items.length === 0 && <p className="text-center text-gray-400 py-16">No curriculum entries yet.</p>}
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full ${levelColor[item.level] || 'bg-gray-100 text-gray-600'}`}>{item.level}</span>
                  <span className="text-xs text-gray-400">Classes {item.class_range}</span>
                </div>
                <p className="font-bold text-gray-800">{item.subject}</p>
                {item.description && <p className="text-gray-500 text-sm mt-1">{item.description}</p>}
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setForm({level: item.level, class_range: item.class_range, subject: item.subject, description: item.description || '', sort_order: item.sort_order}); setEditing(item.id); setShowForm(true); window.scrollTo({top:0, behavior:'smooth'}); }}
                  className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Pencil size={15} /></button>
                <button onClick={() => handleDelete(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCurriculum;
