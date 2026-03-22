import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, PhoneCall, Trophy, Calendar, Bell } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-primary pt-16">
        {/* Animated Background Gradients & Image (Premium look) */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-blue-900 to-[#0a1945] z-0"></div>
          {/* Subtle animated glowing orbs */}
          <div className="absolute top-0 -left-1/4 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/30 via-transparent to-transparent opacity-60 animate-pulse transition-opacity duration-[5000ms]"></div>
          <div className="absolute -bottom-1/4 -right-1/4 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent opacity-50"></div>
          
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="School Campus" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay absolute inset-0"
            onError={(e) => e.target.style.display = 'none'}
          />
          {/* Noise texture overlay for premium feel */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
        </div>
        
        {/* Main Content inside Glassmorphism Card */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-12 pt-16 pb-40 md:pb-56">
          
          <div className="w-full lg:w-3/5 text-left z-20">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 md:px-5 md:py-2.5 mb-6 md:mb-8 font-semibold text-accent text-xs md:text-sm tracking-widest uppercase shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
              <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 md:h-3 md:w-3 bg-accent"></span>
              </span>
              Discover Excellence
            </div>
            <h1 className="text-[2.5rem] leading-[1.1] sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-heading tracking-tight text-white drop-shadow-2xl">
              Shaping the Future <br className="hidden sm:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-blue-200 to-accent">One Student at a Time</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl mb-8 md:mb-10 text-blue-50/90 font-light max-w-xl leading-relaxed">
              Welcome to Excellent Public School, where world-class education meets modern innovation. Join our vibrant community of passionate learners.
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full sm:w-auto">
              <Link to="/admissions" className="group relative w-full sm:w-auto px-8 py-3.5 md:py-4 bg-gradient-to-r from-accent to-yellow-500 text-primary font-bold text-base md:text-lg rounded-full overflow-hidden shadow-[0_0_40px_rgba(245,158,11,0.4)] hover:shadow-[0_0_60px_rgba(245,158,11,0.6)] transition-all duration-300 hover:-translate-y-1 flex justify-center">
                <div className="absolute inset-0 w-full h-full bg-white/20 scale-x-0 group-hover:scale-x-100 transform origin-left transition-transform duration-300"></div>
                <span className="relative flex items-center justify-center gap-2">Apply Now <span className="group-hover:translate-x-1 transition-transform">→</span></span>
              </Link>
              <Link to="/about" className="group w-full sm:w-auto px-8 py-3.5 md:py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-base md:text-lg rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
                Discover More
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-2/5 hidden lg:block relative h-[500px]">
             {/* Premium Composition of Floating UI Elements */}
             
             {/* Main large floating image card */}
             <div className="absolute top-10 right-10 w-72 h-80 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/20 transform rotate-3 hover:rotate-0 transition-transform duration-500 z-10">
               <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent z-10"></div>
               <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80" alt="Students learning" className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700" />
               <div className="absolute bottom-4 left-4 right-4 z-20">
                 <p className="text-white font-bold text-lg leading-tight">Interactive <br/>Learning Environments</p>
               </div>
             </div>

             {/* Secondary smaller floating image card */}
             <div className="absolute top-40 -left-4 w-56 h-56 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/20 transform -rotate-6 hover:rotate-0 transition-transform duration-500 z-20">
               <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=500&q=80" alt="Campus Life" className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700" />
             </div>

            {/* Glowing decorative sphere */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent rounded-full opacity-60 blur-2xl animate-pulse"></div>

             {/* Floating stats card 1 */}
             <div className="absolute bottom-12 -left-12 bg-white/20 backdrop-blur-xl border border-white/30 p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-bounce z-30 flex items-center gap-4" style={{animationDuration: '4s'}}>
               <div className="bg-accent text-primary w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl block">
                 <Trophy size={24} />
               </div>
               <div>
                 <p className="text-3xl font-bold text-white mb-0 font-heading leading-none">100%</p>
                 <p className="text-blue-100 text-xs font-semibold uppercase tracking-widest mt-1">Passing Rate</p>
               </div>
             </div>

             {/* Floating stats card 2 */}
             <div className="absolute -top-4 left-10 bg-white/20 backdrop-blur-xl border border-white/30 px-6 py-4 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-pulse z-30 flex items-center gap-3" style={{animationDuration: '5s'}}>
               <div className="flex -space-x-3">
                 <div className="w-8 h-8 rounded-full border-2 border-primary bg-blue-200"></div>
                 <div className="w-8 h-8 rounded-full border-2 border-primary bg-blue-300"></div>
                 <div className="w-8 h-8 rounded-full border-2 border-primary bg-blue-400"></div>
               </div>
               <p className="text-white text-sm font-semibold uppercase tracking-wider">10k+ Alumni</p>
             </div>
          </div>

        </div>
        
        {/* Custom shape divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
          <svg className="relative block w-full h-[80px] md:h-[180px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,123.95,198.39,115.9,240.24,110.87,281.3,95.16,321.39,56.44Z" className="fill-neutralBody"></path>
          </svg>
        </div>
      </section>

      {/* Quick Links / Features Overlapping the Hero */}
      <section className="relative z-30 bg-neutralBody pb-20">
        <div className="mx-4 md:mx-auto max-w-7xl -mt-24 md:-mt-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {/* Admissions Card */}
            <div className="bg-white rounded-[2rem] p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-100 transition-all duration-300 hover:-translate-y-2 group flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-blue-300 to-secondary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-24 h-24 bg-blue-50/80 text-secondary mx-auto rounded-full flex items-center justify-center mb-8 border border-blue-100 group-hover:bg-secondary group-hover:text-white group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
                <GraduationCap size={44} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading text-primary">Admissions Open</h3>
              <p className="text-gray-500 mb-8 text-sm leading-relaxed max-w-xs">Enroll your child for the upcoming academic year. We offer comprehensive curriculums focusing on holistic development.</p>
              <Link to="/admissions" className="mt-auto text-secondary font-bold hover:text-primary flex items-center gap-2 uppercase tracking-wider text-sm transition-colors">Explore Admissions <span className="group-hover:translate-x-2 transition-transform">→</span></Link>
            </div>

            {/* Academics Card */}
            <div className="bg-white rounded-[2rem] p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-100 transition-all duration-300 hover:-translate-y-2 group flex flex-col items-center text-center relative overflow-hidden md:-translate-y-6">
              <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-blue-300 to-secondary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-24 h-24 bg-blue-50/80 text-secondary mx-auto rounded-full flex items-center justify-center mb-8 border border-blue-100 group-hover:bg-secondary group-hover:text-white group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
                <BookOpen size={44} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading text-primary">Academic Results</h3>
              <p className="text-gray-500 mb-8 text-sm leading-relaxed max-w-xs">Check our latest board examination results, structured curriculums and our outstanding student achievements.</p>
              <Link to="/academics" className="mt-auto text-secondary font-bold hover:text-primary flex items-center gap-2 uppercase tracking-wider text-sm transition-colors">View Curriculum <span className="group-hover:translate-x-2 transition-transform">→</span></Link>
            </div>

            {/* Contact Card */}
            <div className="bg-white rounded-[2rem] p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-100 transition-all duration-300 hover:-translate-y-2 group flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-blue-300 to-secondary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <div className="w-24 h-24 bg-blue-50/80 text-secondary mx-auto rounded-full flex items-center justify-center mb-8 border border-blue-100 group-hover:bg-secondary group-hover:text-white group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300">
                <PhoneCall size={44} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading text-primary">Contact Us</h3>
              <p className="text-gray-500 mb-8 text-sm leading-relaxed max-w-xs">Have questions? Reach out to our administrative office for assistance regarding admissions, fees or queries.</p>
              <Link to="/contact" className="mt-auto text-secondary font-bold hover:text-primary flex items-center gap-2 uppercase tracking-wider text-sm transition-colors">Get in Touch <span className="group-hover:translate-x-2 transition-transform">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-neutralBody">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16 px-4">
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-2">Stay Updated</h2>
            <h3 className="text-3xl md:text-5xl font-bold font-heading text-primary">News & Highlights</h3>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Announcements */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-t-4 border-secondary">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
                <Bell className="text-secondary" size={28} />
                <h3 className="text-2xl font-bold font-heading text-primary">Announcements</h3>
              </div>
              <ul className="space-y-6">
                <li className="flex gap-4 group cursor-pointer">
                  <div className="flex-shrink-0 bg-blue-50 text-secondary p-3 rounded-lg text-center min-w-[70px] group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="block text-2xl font-bold">15</span>
                    <span className="text-xs font-semibold uppercase tracking-wider">Mar</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-darkText group-hover:text-secondary transition-colors leading-tight mb-2">Summer Vacation Circular for Primary Classes</h4>
                    <p className="text-sm text-gray-500 line-clamp-2">Important dates regarding upcoming holidays have been updated on the notice board.</p>
                  </div>
                </li>
                <li className="flex gap-4 group cursor-pointer">
                  <div className="flex-shrink-0 bg-blue-50 text-secondary p-3 rounded-lg text-center min-w-[70px] group-hover:bg-secondary group-hover:text-white transition-colors">
                    <span className="block text-2xl font-bold">10</span>
                    <span className="text-xs font-semibold uppercase tracking-wider">Mar</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-darkText group-hover:text-secondary transition-colors leading-tight mb-2">Fee Submission Deadline</h4>
                    <p className="text-sm text-gray-500 line-clamp-2">Last date to submit 1st term fees without late fine is 20th March.</p>
                  </div>
                </li>
              </ul>
              <div className="mt-8 text-center pt-6 border-t border-gray-100">
                <Link to="/notices" className="text-sm font-bold text-secondary hover:text-primary transition-colors flex items-center justify-center gap-1">View All Announcements <span>→</span></Link>
              </div>
            </div>

            {/* Events */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-t-4 border-accent">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
                <Calendar className="text-accent" size={28} />
                <h3 className="text-2xl font-bold font-heading text-primary">Upcoming Events</h3>
              </div>
              <ul className="space-y-6">
                <li className="relative pl-6 py-1 group">
                  <span className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent group-hover:scale-150 transition-transform"></span>
                  <h4 className="font-bold text-darkText leading-tight mb-1">Annual Sports Meet</h4>
                  <p className="text-sm text-gray-500 flex items-center gap-2"><Calendar size={14} className="text-gray-400"/> April 10, 2026</p>
                </li>
                <li className="relative pl-6 py-1 group">
                  <span className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent group-hover:scale-150 transition-transform"></span>
                  <h4 className="font-bold text-darkText leading-tight mb-1">Science Exhibition & Fair</h4>
                  <p className="text-sm text-gray-500 flex items-center gap-2"><Calendar size={14} className="text-gray-400"/> April 25, 2026</p>
                </li>
                <li className="relative pl-6 py-1 group">
                  <span className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent group-hover:scale-150 transition-transform"></span>
                  <h4 className="font-bold text-darkText leading-tight mb-1">Parent-Teacher Meeting</h4>
                  <p className="text-sm text-gray-500 flex items-center gap-2"><Calendar size={14} className="text-gray-400"/> May 5, 2026</p>
                </li>
              </ul>
            </div>

            {/* Achievements */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border-t-4 border-primary">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
                <Trophy className="text-primary" size={28} />
                <h3 className="text-2xl font-bold font-heading text-primary">Achievements</h3>
              </div>
              <div className="space-y-5">
                <div className="relative h-36 rounded-xl overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1561525140-c2a4cc68e4bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Achievement" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex flex-col justify-end p-4">
                    <h4 className="text-white text-base font-bold leading-tight">State Level Debate</h4>
                    <p className="text-accent text-sm font-semibold mt-1">1st Prize Winner</p>
                  </div>
                </div>
                <div className="relative h-36 rounded-xl overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1546410531-b4c4f923a1a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Achievement" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex flex-col justify-end p-4">
                    <h4 className="text-white text-base font-bold leading-tight">Inter-School Sports</h4>
                    <p className="text-accent text-sm font-semibold mt-1">Champion Trophy</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
