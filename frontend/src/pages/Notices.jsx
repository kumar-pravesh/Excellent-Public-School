import React, { useState, useEffect } from 'react';
import { Bell, Calendar, FileText, Pin } from 'lucide-react';
import api from '../services/api';

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/notices')
      .then(({ data }) => setNotices(data))
      .catch(err => console.error('Failed to load notices', err))
      .finally(() => setLoading(false));
  }, []);

  const getIcon = (category) => {
    if (category === 'exam') return <FileText size={24} />;
    if (category === 'circular') return <Calendar size={24} />;
    return <Bell size={24} />;
  };

  return (
    <div className="flex flex-col">
      <section className="bg-primary text-white py-24 relative">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">Notices & Circulars</h1>
          <p className="text-xl max-w-2xl mx-auto text-indigo-100 font-light">Stay updated with the latest announcements, examination schedules, and circulars.</p>
        </div>
      </section>

      <section className="py-20 bg-neutralBody min-h-[60vh]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
            <div className="space-y-6">
              {loading ? (
                <div className="text-center py-16 text-gray-400">Loading notices...</div>
              ) : notices.length === 0 ? (
                <div className="text-center py-16 text-gray-400">No notices available right now.</div>
              ) : (
                notices.map((notice) => (
                  <div key={notice.id} className="flex flex-col gap-4 items-start p-6 rounded-2xl border border-gray-100 hover:border-secondary hover:shadow-md transition-all group bg-gray-50 hover:bg-white">
                    <div className="flex items-start gap-4 w-full">
                      <div className="bg-blue-100 text-secondary p-3 rounded-xl flex-shrink-0 mt-1">
                        {getIcon(notice.category)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          {notice.is_pinned && <Pin size={16} className="text-accent" />}
                          <span className="text-xs font-bold px-3 py-1 bg-gray-200 text-gray-700 rounded-full uppercase tracking-wider">{notice.category}</span>
                          <span className="text-sm text-gray-500 font-medium">
                            {new Date(notice.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-darkText group-hover:text-primary transition-colors">{notice.title}</h3>
                        <p className="text-gray-600 mt-3 whitespace-pre-wrap">{notice.content}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Notices;
