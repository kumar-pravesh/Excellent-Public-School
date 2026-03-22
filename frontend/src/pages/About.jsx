import React from 'react';
import { Award, Target, Users, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-primary text-white py-24 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">About Us</h1>
          <p className="text-xl max-w-2xl mx-auto text-indigo-100 font-light">Discover our rich history, our vision for the future, and the values that drive our educational excellence.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-28">
          <div>
            <h2 className="text-4xl font-bold font-heading text-primary border-l-4 border-accent pl-5 mb-8">Our History</h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              Established in 1995, Excellent Public School started with a simple yet profound mission: to provide world-class education that shapes well-rounded individuals. Over the decades, we have grown from a small campus to a sprawling educational institution that serves thousands of students.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Our journey has been marked by continuous innovation in teaching methodologies, infrastructural development, and most importantly, the success stories of our alumni who are now making significant contributions across the globe.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-neutralBody p-8 rounded-2xl text-center shadow-sm border border-gray-100 hover:border-secondary transition-colors group">
              <span className="text-5xl font-bold text-secondary block mb-3 group-hover:scale-110 transition-transform">25+</span>
              <span className="text-sm font-bold text-gray-500 tracking-wider uppercase">Years of Excellence</span>
            </div>
            <div className="bg-neutralBody p-8 rounded-2xl text-center shadow-sm border border-gray-100 mt-10 hover:border-secondary transition-colors group">
              <span className="text-5xl font-bold text-secondary block mb-3 group-hover:scale-110 transition-transform">10k+</span>
              <span className="text-sm font-bold text-gray-500 tracking-wider uppercase">Alumni Worldwide</span>
            </div>
            <div className="bg-neutralBody p-8 rounded-2xl text-center shadow-sm border border-gray-100 -mt-10 hover:border-secondary transition-colors group">
              <span className="text-5xl font-bold text-secondary block mb-3 group-hover:scale-110 transition-transform">150+</span>
              <span className="text-sm font-bold text-gray-500 tracking-wider uppercase">Expert Faculty</span>
            </div>
            <div className="bg-neutralBody p-8 rounded-2xl text-center shadow-sm border border-gray-100 hover:border-secondary transition-colors group">
              <span className="text-5xl font-bold text-secondary block mb-3 group-hover:scale-110 transition-transform">100%</span>
              <span className="text-sm font-bold text-gray-500 tracking-wider uppercase">Passing Rate</span>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-28">
          <div className="bg-primary text-white p-12 rounded-3xl shadow-xl relative overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <Target className="absolute -right-10 -bottom-10 text-white w-64 h-64 opacity-5" />
            <h3 className="text-3xl font-bold font-heading mb-6 flex items-center gap-4"><div className="bg-accent p-3 rounded-full"><Target className="text-primary w-6 h-6" /></div> Our Vision</h3>
            <p className="text-lg leading-relaxed relative z-10 text-indigo-100 font-light">
              To be a premier institution of learning that nurtures global citizens equipped with academic excellence, moral integrity, and a passion for lifelong learning, empowering them to drive positive change in the world.
            </p>
          </div>
          <div className="bg-secondary text-white p-12 rounded-3xl shadow-xl relative overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <Award className="absolute -right-10 -bottom-10 text-white w-64 h-64 opacity-5" />
            <h3 className="text-3xl font-bold font-heading mb-6 flex items-center gap-4"><div className="bg-accent p-3 rounded-full"><Award className="text-primary w-6 h-6" /></div> Our Mission</h3>
            <p className="text-lg leading-relaxed relative z-10 text-blue-100 font-light">
              To provide a dynamic and inclusive educational environment that fosters critical thinking, creativity, and character development, ensuring every student reaches their full potential.
            </p>
          </div>
        </div>

        {/* Principal's Message */}
        <div className="bg-gradient-to-br from-neutralBody to-blue-50 rounded-[3rem] p-10 md:p-16 shadow-lg border border-white mb-28">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-5/12 flex-shrink-0 relative">
              <div className="absolute inset-0 bg-accent rounded-3xl transform translate-x-4 translate-y-4"></div>
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80" alt="Principal" className="rounded-3xl shadow-xl w-full h-auto object-cover relative z-10" />
            </div>
            <div className="w-full md:w-7/12">
              <h2 className="text-4xl font-bold font-heading text-primary mb-2">Principal's Message</h2>
              <p className="text-secondary font-bold text-lg mb-8">Dr. Robert Wilkins, Ph.D. in Education</p>
              <div className="text-gray-700 space-y-5 italic leading-relaxed text-xl relative">
                <span className="text-6xl text-secondary opacity-20 absolute -top-6 -left-6 font-serif">"</span>
                <p>Welcome to Excellent Public School. Education is not merely the accumulation of facts; it is the preparation for life itself.</p>
                <p>Our dedicated faculty members work tirelessly to create an environment where curiosity is celebrated, challenges are embraced, and every achievement is a stepping stone to greater horizons. We invite you to be a part of this transformational journey.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Infrastructure */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-primary mb-4">World-Class Infrastructure</h2>
            <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">Providing the modern facilities to support optimal learning experiences that prepare students for the digital age.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="overflow-hidden h-56">
                <img src="https://images.unsplash.com/photo-1576495199011-eb94736d05d6?auto=format&fit=crop&q=80" alt="Library" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold font-heading text-primary mb-3">Digital Library</h4>
                <p className="text-gray-600 leading-relaxed">Over 50,000+ physical and digital resources available for comprehensive research and reading.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="overflow-hidden h-56">
                <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80" alt="Labs" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold font-heading text-primary mb-3">Advanced Smart Labs</h4>
                <p className="text-gray-600 leading-relaxed">State-of-the-art physics, chemistry, biology, and high-tech computer laboratories for hands-on learning.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="overflow-hidden h-56">
                <img src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&q=80" alt="Sports" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold font-heading text-primary mb-3">Sports Complex</h4>
                <p className="text-gray-600 leading-relaxed">Indoor stadium, Olympic-size swimming pool, and multiple playing fields for athletic development.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
