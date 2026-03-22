import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const { data } = await api.get('/gallery');
        setImages(data);
      } catch (err) {
        console.error('Failed to fetch gallery images', err);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, []);

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <div className="flex flex-col">
      <section className="bg-primary text-white py-24 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">Photo Gallery</h1>
          <p className="text-xl max-w-2xl mx-auto text-indigo-100 font-light">A glimpse into the vibrant life, events, and infrastructure at Excellent Public School.</p>
        </div>
      </section>

      <section className="py-20 bg-neutralBody min-h-[600px]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10 md:mb-12">
            {['all', 'infrastructure', 'events', 'sports'].map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 md:px-6 text-sm md:text-base rounded-full font-bold capitalize transition-all ${filter === cat ? 'bg-secondary text-white shadow-md' : 'bg-white text-gray-600 hover:bg-blue-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-16 text-gray-400">Loading gallery images...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredImages.length === 0 && (
                <div className="col-span-1 sm:col-span-2 md:col-span-3 text-center text-gray-400 py-16">
                  No images found for this category.
                </div>
              )}
              {filteredImages.map((img) => (
                <div key={img.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group relative">
                  <div className="h-64 overflow-hidden">
                    <img src={img.image_url} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <h3 className="text-white font-bold text-xl">{img.title}</h3>
                    <p className="text-secondary font-bold text-sm uppercase tracking-wide">{img.category}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
export default Gallery;
