import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import toast, { Toaster } from 'react-hot-toast';
import { Trash2, Pencil, Plus } from 'lucide-react';

const emptyForm = { title: '', image_url: '', category: 'events' };

const AdminGallery = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchItems = async () => {
    try { const { data } = await api.get('/gallery'); setItems(data); }
    catch { toast.error('Failed to load gallery.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) { await api.put(`/gallery/${editing}`, form); toast.success('Updated!'); }
      else { await api.post('/gallery', form); toast.success('Image added!'); }
      setForm(emptyForm); setEditing(null); setShowForm(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.error || 'Error.'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this image?')) return;
    try { await api.delete(`/gallery/${id}`); toast.success('Deleted!'); fetchItems(); }
    catch { toast.error('Delete failed.'); }
  };

  return (
    <div>
      <Toaster position="top-right" />
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Gallery</h2>
        <button onClick={() => { setShowForm(!showForm); setEditing(null); setForm(emptyForm); }}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-900 transition-colors">
          <Plus size={18} /> Add Image
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8 space-y-4">
          <h3 className="font-bold text-gray-700">{editing ? 'Edit Image' : 'Add New Image'}</h3>
          <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
            placeholder="Image title" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
          <input required value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})}
            placeholder="Image URL (https://...)" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
          <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
            className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-white">
            {['events','sports','infrastructure'].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {form.image_url && <img src={form.image_url} alt="preview" className="h-40 rounded-xl object-cover border border-gray-200" onError={e => e.target.style.display='none'} />}
          <div className="flex gap-3">
            <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-900 transition-colors">{editing ? 'Update' : 'Add'}</button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); setForm(emptyForm); }}
              className="bg-gray-100 text-gray-600 px-6 py-2.5 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <div className="text-center py-16 text-gray-400">Loading...</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {items.length === 0 && <p className="col-span-3 text-center text-gray-400 py-16">No images yet.</p>}
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img src={item.image_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-800 text-sm">{item.title}</p>
                  <span className="text-xs bg-blue-50 text-primary px-2 py-0.5 rounded-full font-medium capitalize">{item.category}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setForm({title: item.title, image_url: item.image_url, category: item.category}); setEditing(item.id); setShowForm(true); window.scrollTo({top:0, behavior:'smooth'}); }}
                    className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Pencil size={15} /></button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
