import React, { useState } from 'react';
import { ClipboardList, CheckCircle2, IndianRupee, HelpCircle } from 'lucide-react';
import api from '../services/api';
import toast, { Toaster } from 'react-hot-toast';

const emptyForm = { student_name: '', dob: '', parent_name: '', class_applying: '', email: '', phone: '', prev_school: '' };

const Admissions = () => {
  const [activeTab, setActiveTab] = useState('process');
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/admissions', form);
      toast.success('Application submitted successfully! Check your email for confirmation.');
      setForm(emptyForm);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to submit application.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col">
      <section className="bg-primary text-white py-24 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">Admissions</h1>
          <p className="text-xl max-w-2xl mx-auto text-indigo-100 font-light">Join the Excellent Public School family. Begin your journey toward academic and personal excellence.</p>
        </div>
      </section>

      <section className="py-20 bg-neutralBody">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-16">
            <button onClick={() => setActiveTab('process')} className={`flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold transition-all shadow-sm w-full sm:w-auto text-sm md:text-base ${activeTab === 'process' ? 'bg-secondary text-white' : 'bg-white text-gray-600 hover:bg-blue-50'}`}>
              <ClipboardList size={20} className="w-5 h-5" /> Process & Eligibility
            </button>
            <button onClick={() => setActiveTab('fees')} className={`flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold transition-all shadow-sm w-full sm:w-auto text-sm md:text-base ${activeTab === 'fees' ? 'bg-secondary text-white' : 'bg-white text-gray-600 hover:bg-blue-50'}`}>
              <IndianRupee size={20} className="w-5 h-5" /> Fee Structure
            </button>
            <button onClick={() => setActiveTab('apply')} className={`flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 rounded-xl font-bold transition-all shadow-sm w-full sm:w-auto text-sm md:text-base ${activeTab === 'apply' ? 'bg-accent text-primary' : 'bg-white text-gray-600 hover:bg-yellow-50'}`}>
              <CheckCircle2 size={20} className="w-5 h-5" /> Apply Online
            </button>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 min-h-[500px]">
            {activeTab === 'process' && (
              <div className="animate-in fade-in duration-500">
                <h2 className="text-3xl font-bold font-heading text-primary border-l-4 border-secondary pl-4 mb-8">Admission Process</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-secondary"><span className="bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span> Registration</h3>
                    <p className="text-gray-600 mb-6">Complete the online registration form or collect the registration packet from the admission office. Submit all required documents.</p>
                    
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-secondary"><span className="bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span> Entrance Assessment</h3>
                    <p className="text-gray-600 mb-6">Registered candidates for classes I and above will undergo a brief assessment in English, Mathematics, and General Awareness.</p>
                    
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-secondary"><span className="bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span> Interaction</h3>
                    <p className="text-gray-600 mb-6">Shortlisted candidates along with their parents will be invited for a brief interaction with the Principal/Academic Head.</p>
                    
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-secondary"><span className="bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span> Admission Formalities</h3>
                    <p className="text-gray-600">Upon selection, complete the fee payment and submit the final transfer certificate and medical forms to confirm admission.</p>
                  </div>
                  <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
                    <h3 className="text-2xl font-bold font-heading text-primary mb-6">Eligibility Criteria</h3>
                    <ul className="space-y-4 text-gray-700">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="text-green-500 flex-shrink-0 mt-1 w-5 h-5" />
                        <span><strong>Pre-Primary:</strong> Minimum age of 3+ years as of 31st March of the academic year.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="text-green-500 flex-shrink-0 mt-1 w-5 h-5" />
                        <span><strong>Class I onward:</strong> Proportionate age criteria and successful completion of the previous class from a recognized school.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="text-green-500 flex-shrink-0 mt-1 w-5 h-5" />
                        <span><strong>Required Documents:</strong> Birth Certificate, Aadhar Card (Student & Parents), Previous 2 years report cards, Original TC (for Class II+), 4 Passport size photos.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'fees' && (
              <div className="animate-in fade-in duration-500">
                <h2 className="text-3xl font-bold font-heading text-primary border-l-4 border-secondary pl-4 mb-4">Fee Structure (2026-27)</h2>
                <p className="text-gray-600 mb-8 max-w-3xl">Our fee structure is transparent with no hidden charges. All fees are payable on a quarterly basis.</p>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-primary text-white">
                        <th className="p-4 rounded-tl-xl font-semibold">Class Group</th>
                        <th className="p-4 font-semibold">Registration (One Time)</th>
                        <th className="p-4 font-semibold">Admission Fee (One Time)</th>
                        <th className="p-4 rounded-tr-xl font-semibold">Tuition Fee (Quarterly)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 font-bold text-gray-800">Pre-Primary (Play to UKG)</td>
                        <td className="p-4 text-gray-600">₹ 1,000</td>
                        <td className="p-4 text-gray-600">₹ 5,000</td>
                        <td className="p-4 text-gray-600 font-semibold text-secondary">₹ 7,500</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 font-bold text-gray-800">Primary (I to V)</td>
                        <td className="p-4 text-gray-600">₹ 1,000</td>
                        <td className="p-4 text-gray-600">₹ 8,000</td>
                        <td className="p-4 text-gray-600 font-semibold text-secondary">₹ 9,000</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 font-bold text-gray-800">Middle School (VI to VIII)</td>
                        <td className="p-4 text-gray-600">₹ 1,000</td>
                        <td className="p-4 text-gray-600">₹ 10,000</td>
                        <td className="p-4 text-gray-600 font-semibold text-secondary">₹ 11,500</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4 font-bold text-gray-800">Secondary (IX & X)</td>
                        <td className="p-4 text-gray-600">₹ 1,500</td>
                        <td className="p-4 text-gray-600">₹ 12,000</td>
                        <td className="p-4 text-gray-600 font-semibold text-secondary">₹ 14,000</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="p-4 font-bold text-gray-800 rounded-bl-xl">Senior Secondary (XI & XII)</td>
                        <td className="p-4 text-gray-600">₹ 1,500</td>
                        <td className="p-4 text-gray-600">₹ 15,000</td>
                        <td className="p-4 text-gray-600 font-semibold text-secondary pl-3 rounded-br-xl">₹ 16,500</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-8 flex items-start gap-4 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <HelpCircle className="text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-yellow-800">Transport fees and Annual Activity charges are calculated separately based on the distance and opted activities respectively. Please contact the accounts office for detailed breakdown.</p>
                </div>
              </div>
            )}

            {activeTab === 'apply' && (
              <div className="animate-in fade-in duration-500 max-w-3xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold font-heading text-primary mb-2">Online Admission Form</h2>
                  <p className="text-gray-600">Fill out this preliminary form and our admissions counselor will contact you shortly.</p>
                </div>
                
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Student's Full Name *</label>
                      <input type="text" required value={form.student_name} onChange={e => setForm({...form, student_name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" placeholder="Enter student's name" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Date of Birth *</label>
                      <input type="date" required value={form.dob} onChange={e => setForm({...form, dob: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Parent/Guardian Name *</label>
                      <input type="text" required value={form.parent_name} onChange={e => setForm({...form, parent_name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" placeholder="Enter parent's name" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Class Applying For *</label>
                      <select required value={form.class_applying} onChange={e => setForm({...form, class_applying: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all bg-white">
                        <option value="">Select Class</option>
                        <option value="Nursery">Nursery / LKG</option>
                        <option value="Prep">Prep / UKG</option>
                        <option value="I">Class I</option>
                        <option value="II">Class II</option>
                        <option value="III">Class III</option>
                        <option value="IV">Class IV</option>
                        <option value="V">Class V</option>
                        <option value="VI">Class VI</option>
                        <option value="VII">Class VII</option>
                        <option value="VIII">Class VIII</option>
                        <option value="IX">Class IX</option>
                        <option value="X">Class X</option>
                        <option value="XI">Class XI</option>
                        <option value="XII">Class XII</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                      <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" placeholder="example@email.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                      <input type="tel" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Previous School Details (If any)</label>
                    <textarea rows="3" value={form.prev_school} onChange={e => setForm({...form, prev_school: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all" placeholder="School name, board, standard completed..."></textarea>
                  </div>
                  <div className="pt-4">
                    <button type="submit" disabled={loading} className="w-full bg-primary hover:bg-blue-900 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all font-heading text-lg disabled:opacity-60">
                      {loading ? 'Submitting Application...' : 'Submit Application'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
