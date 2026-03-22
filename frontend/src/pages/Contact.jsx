import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const emptyForm = { name: '', email: '', phone: '', subject: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', form);
      toast.success('Message sent! We will get back to you soon.');
      setForm(emptyForm);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to send message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col">
      <section className="bg-primary text-white py-24 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">Contact Us</h1>
          <p className="text-xl max-w-2xl mx-auto text-indigo-100 font-light">We are here to help and answer any question you might have. We look forward to hearing from you.</p>
        </div>
      </section>

      <section className="py-20 bg-neutralBody">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold font-heading text-primary mb-8 border-l-4 border-accent pl-4">Get In Touch</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-secondary transition-colors group">
                  <div className="bg-blue-50 text-secondary p-4 rounded-full group-hover:bg-secondary group-hover:text-white transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-darkText mb-2">School Address</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Excellent Public School Campus<br />
                      Main Road, Sanhaula<br />
                      Bhagalpur, Bihar 813205
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-secondary transition-colors group">
                  <div className="bg-blue-50 text-secondary p-4 rounded-full group-hover:bg-secondary group-hover:text-white transition-colors">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-darkText mb-2">Phone Numbers</h3>
                    <p className="text-gray-600 leading-relaxed mb-1"><strong>Reception:</strong> +91 98765 43210</p>
                    <p className="text-gray-600 leading-relaxed mb-1"><strong>Admissions:</strong> +91 98765 43211</p>
                    <p className="text-gray-600 leading-relaxed"><strong>Transport:</strong> +91 98765 43212</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-secondary transition-colors group">
                  <div className="bg-blue-50 text-secondary p-4 rounded-full group-hover:bg-secondary group-hover:text-white transition-colors">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-darkText mb-2">Email Address</h3>
                    <p className="text-gray-600 leading-relaxed mb-1"><strong>General:</strong> info@excellentschool.com</p>
                    <p className="text-gray-600 leading-relaxed"><strong>Admissions:</strong> admissions@excellentschool.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-secondary transition-colors group">
                  <div className="bg-blue-50 text-secondary p-4 rounded-full group-hover:bg-secondary group-hover:text-white transition-colors">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-darkText mb-2">Office Hours</h3>
                    <p className="text-gray-600 leading-relaxed mb-1"><strong>Mon - Fri:</strong> 8:00 AM - 4:00 PM</p>
                    <p className="text-gray-600 leading-relaxed"><strong>Saturday:</strong> 9:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-10 border border-gray-100">
              <h2 className="text-3xl font-bold font-heading text-primary mb-2">Send us a Message</h2>
              <p className="text-gray-600 mb-8">Feel free to drop us a line below and we will get back to you as soon as possible.</p>
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Your Name *</label>
                  <input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-gray-50 focus:bg-white" placeholder="John Doe" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                    <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-gray-50 focus:bg-white" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-gray-50 focus:bg-white" placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Subject *</label>
                  <select required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-gray-50 focus:bg-white text-gray-700">
                    <option value="">Select a subject...</option>
                    <option value="Admission Inquiry">Admission Inquiry</option>
                    <option value="Fee Related">Fee Related</option>
                    <option value="Careers / Jobs">Careers / Jobs</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Your Message *</label>
                  <textarea rows="4" required value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-gray-50 focus:bg-white resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-primary hover:bg-blue-900 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all font-heading text-lg flex items-center justify-center gap-2 disabled:opacity-60">
                  <Send size={20} /> {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="h-96 w-full bg-gray-200 relative">
        <iframe 
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3611.838421443697!2d87.1704!3d25.1384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f0f9b6c4b2b1b1%3A0x6b6cfb2f6b6cfb2f!2sSanhaula%2C%20Bihar!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-1000"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
