import React, { useState, useEffect } from 'react';
import { BookOpen, MonitorPlay, FlaskConical, Languages } from 'lucide-react';
import api from '../services/api';

const Academics = () => {
  const [curriculum, setCurriculum] = useState([]);
  
  useEffect(() => {
    api.get('/curriculum')
      .then(({ data }) => setCurriculum(data))
      .catch(err => console.error('Failed to load curriculum', err));
  }, []);

  const getSubjects = (level) => curriculum.filter(c => c.level === level);

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-primary text-white py-24 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1577896849786-738ed6c78bc3?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">Academics</h1>
          <p className="text-xl max-w-2xl mx-auto text-indigo-100 font-light">Explore our comprehensive curriculum designed to foster excellence and holistic development.</p>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-primary mb-4">Our Curriculum Framework</h2>
            <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">We follow the standard CBSE guidelines integrated with modern pedagogical approaches to provide a balanced education.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Primary */}
            <div className="bg-neutralBody p-10 rounded-3xl text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-secondary group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-secondary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-24 h-24 bg-white text-secondary mx-auto rounded-full flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                <Languages size={40} />
              </div>
              <h3 className="text-2xl font-bold font-heading text-primary mb-2">Primary Education</h3>
              <p className="text-accent font-bold mb-6 text-sm uppercase tracking-wider">Classes I - V</p>
              <p className="text-gray-600 leading-relaxed text-sm mb-8 line-clamp-3">Focusing on foundational literacy, numeracy, and environmental awareness through play-way and interactive methods.</p>
              <div className="bg-white p-6 rounded-2xl text-left shadow-sm min-h-[160px]">
                <ul className="text-sm font-semibold text-gray-700 space-y-3">
                  {getSubjects('primary').length === 0 ? (
                    <li className="text-gray-400 font-normal">Loading subjects...</li>
                  ) : (
                    getSubjects('primary').map(sub => (
                      <li key={sub.id} className="flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0 mt-1.5"></span> 
                        <div>
                          <span>{sub.subject}</span>
                          {sub.description && <p className="text-xs text-gray-500 font-normal mt-0.5">{sub.description}</p>}
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>

            {/* Middle */}
            <div className="bg-neutralBody p-10 rounded-3xl text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-secondary group relative overflow-hidden md:-translate-y-6">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-secondary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-24 h-24 bg-white text-secondary mx-auto rounded-full flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                <BookOpen size={40} />
              </div>
              <h3 className="text-2xl font-bold font-heading text-primary mb-2">Middle School</h3>
              <p className="text-accent font-bold mb-6 text-sm uppercase tracking-wider">Classes VI - VIII</p>
              <p className="text-gray-600 leading-relaxed text-sm mb-8 line-clamp-3">Transitioning to structured learning with an emphasis on conceptual clarity, logical reasoning, and project-based assignments.</p>
              <div className="bg-white p-6 rounded-2xl text-left shadow-sm min-h-[160px]">
                <ul className="text-sm font-semibold text-gray-700 space-y-3">
                  {getSubjects('middle').length === 0 ? (
                    <li className="text-gray-400 font-normal">Loading subjects...</li>
                  ) : (
                    getSubjects('middle').map(sub => (
                      <li key={sub.id} className="flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0 mt-1.5"></span> 
                        <div>
                          <span>{sub.subject}</span>
                          {sub.description && <p className="text-xs text-gray-500 font-normal mt-0.5">{sub.description}</p>}
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>

            {/* Secondary */}
            <div className="bg-neutralBody p-10 rounded-3xl text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-secondary group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-secondary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-24 h-24 bg-white text-secondary mx-auto rounded-full flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                <FlaskConical size={40} />
              </div>
              <h3 className="text-2xl font-bold font-heading text-primary mb-2">Secondary & Higher</h3>
              <p className="text-accent font-bold mb-6 text-sm uppercase tracking-wider">Classes IX - XII</p>
              <p className="text-gray-600 leading-relaxed text-sm mb-8 line-clamp-3">Rigorous academic preparation tailored for board examinations and competitive exams with dedicated career counseling.</p>
              <div className="bg-white p-6 rounded-2xl text-left shadow-sm min-h-[160px]">
                <ul className="text-sm font-semibold text-gray-700 space-y-3">
                  {getSubjects('secondary').length === 0 ? (
                    <li className="text-gray-400 font-normal">Loading subjects...</li>
                  ) : (
                    getSubjects('secondary').map(sub => (
                      <li key={sub.id} className="flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0 mt-1.5"></span> 
                        <div>
                          <span>{sub.subject}</span>
                          {sub.description && <p className="text-xs text-gray-500 font-normal mt-0.5">{sub.description}</p>}
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-heading mb-8 border-l-4 border-accent pl-6 tracking-wide text-white leading-tight">Innovative Teaching Methodology</h2>
              <p className="text-indigo-100 leading-relaxed text-xl mb-10 font-light">
                We believe that every child is unique and learns differently. Our teachers employ a variety of instructional strategies to cater to diverse learning styles and foster deeper understanding.
              </p>
              <ul className="space-y-8">
                <li className="flex items-start gap-6 bg-white/5 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                  <div className="bg-accent/20 p-4 rounded-full flex-shrink-0">
                    <MonitorPlay className="text-accent w-8 h-8" />
                  </div>
                  <div>
                    <strong className="block text-2xl font-heading mb-2">Smart Classrooms</strong>
                    <span className="text-indigo-100 text-base font-light leading-relaxed block">Integration of interactive smart boards and multimedia content to make abstract concepts visual and engaging.</span>
                  </div>
                </li>
                <li className="flex items-start gap-6 bg-white/5 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                  <div className="bg-accent/20 p-4 rounded-full flex-shrink-0">
                    <FlaskConical className="text-accent w-8 h-8" />
                  </div>
                  <div>
                    <strong className="block text-2xl font-heading mb-2">Experiential Learning</strong>
                    <span className="text-indigo-100 text-base font-light leading-relaxed block">Learning by doing through well-equipped lab experiments, educational field trips, and real-world projects.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/10 transform hover:scale-105 transition-transform duration-700">
               <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80" alt="Students Learning" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
               <div className="absolute bottom-10 flex w-full justify-center">
                 <div className="bg-white/20 backdrop-blur-md px-8 py-4 rounded-full border border-white/30 text-white font-bold tracking-widest text-sm uppercase">Empowering Minds</div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
