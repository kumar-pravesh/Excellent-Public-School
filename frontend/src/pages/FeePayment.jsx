import React, { useState } from 'react';
import { CreditCard, CheckCircle } from 'lucide-react';
import api from '../services/api';
import toast, { Toaster } from 'react-hot-toast';

const FeePayment = () => {
  const [form, setForm] = useState({
    student_name: '',
    class: '',
    email: '',
    phone: '',
    amount: '',
  });
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/fees/create-order', form);

      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: 'Excellent Public School',
        description: `Fee Payment — ${form.student_name} (Class ${form.class})`,
        order_id: data.orderId,
        handler: async (response) => {
          try {
            await api.post('/fees/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            setPaid(true);
            toast.success('Payment successful! Receipt sent to your email.');
          } catch {
            toast.error('Payment verification failed. Contact school admin.');
          }
        },
        prefill: {
          name: form.student_name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: '#1E3A8A' },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => {
        toast.error('Payment failed. Please try again.');
      });
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Could not initiate payment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col">
      <Toaster position="top-right" />

      {/* Hero */}
      <section className="bg-primary text-white py-20 relative">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Online Fee Payment</h1>
          <p className="text-xl text-indigo-100 font-light">Secure, fast, and convenient fee payment powered by Razorpay.</p>
        </div>
      </section>

      <section className="py-16 bg-neutralBody min-h-[600px]">
        <div className="container mx-auto px-4 max-w-2xl">
          {paid ? (
            <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
              <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Payment Successful!</h2>
              <p className="text-gray-500 mb-6">A receipt has been sent to <strong>{form.email}</strong>. Thank you!</p>
              <button onClick={() => { setPaid(false); setForm({ student_name: '', class: '', email: '', phone: '', amount: '' }); }}
                className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-900 transition-colors">
                Make Another Payment
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-primary p-3 rounded-xl">
                  <CreditCard className="text-white w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Fee Payment Form</h2>
                  <p className="text-gray-400 text-sm">Powered by Razorpay (Test Mode)</p>
                </div>
              </div>

              <form onSubmit={handlePayment} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Student Name *</label>
                    <input required value={form.student_name} onChange={e => setForm({...form, student_name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Enter student name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Class *</label>
                    <select required value={form.class} onChange={e => setForm({...form, class: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary bg-white">
                      <option value="">Select Class</option>
                      {['Nursery/LKG','Prep/UKG','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'].map(c => (
                        <option key={c} value={c}>Class {c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Parent/Guardian Email *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                    <input required type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Amount (₹) *</label>
                  <input required type="number" min="1" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter fee amount in ₹" />
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
                  <strong>Test Mode:</strong> Use card <code className="bg-yellow-100 px-1 rounded">4111 1111 1111 1111</code>, any future expiry, any CVV.
                </div>

                <button type="submit" disabled={loading}
                  className="w-full bg-primary hover:bg-blue-900 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all text-lg disabled:opacity-60 flex items-center justify-center gap-2">
                  <CreditCard size={20} />
                  {loading ? 'Initiating...' : `Pay ₹${form.amount || '0'} Securely`}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default FeePayment;
