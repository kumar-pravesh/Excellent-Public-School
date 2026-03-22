import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import toast, { Toaster } from 'react-hot-toast';
import { MailOpen, Mail } from 'lucide-react';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try { const { data } = await api.get('/contact'); setMessages(data); }
    catch { toast.error('Failed to load messages.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const markRead = async (id) => {
    try { await api.patch(`/contact/${id}/read`); fetchData(); }
    catch { toast.error('Failed to mark as read.'); }
  };

  return (
    <div>
      <Toaster position="top-right" />
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Messages</h2>

      {loading ? <div className="text-center py-16 text-gray-400">Loading...</div> : (
        <div className="space-y-4">
          {messages.length === 0 && <p className="text-center text-gray-400 py-16">No messages yet.</p>}
          {messages.map(m => (
            <div key={m.id} className={`bg-white rounded-2xl border shadow-sm p-5 ${m.is_read ? 'border-gray-100' : 'border-blue-200 bg-blue-50/30'}`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {m.is_read ? <MailOpen size={16} className="text-gray-400" /> : <Mail size={16} className="text-primary" />}
                    <span className="font-bold text-gray-800">{m.name}</span>
                    {!m.is_read && <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">New</span>}
                  </div>
                  <p className="text-sm text-gray-500">{m.email}{m.phone && ` · ${m.phone}`}</p>
                  {m.subject && <p className="text-sm font-semibold text-gray-700 mt-2">Subject: {m.subject}</p>}
                  <p className="text-gray-600 mt-2 text-sm whitespace-pre-wrap">{m.message}</p>
                  <p className="text-gray-400 text-xs mt-3">{new Date(m.created_at).toLocaleString('en-IN')}</p>
                </div>
                {!m.is_read && (
                  <button onClick={() => markRead(m.id)}
                    className="text-sm bg-primary text-white px-4 py-2 rounded-xl hover:bg-blue-900 transition-colors">
                    Mark Read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
