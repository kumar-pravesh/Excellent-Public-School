import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const MainLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header / Navbar */}
      <header className="bg-primary text-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-xl md:text-2xl font-heading font-bold flex items-center gap-2">
              <span className="bg-accent text-primary rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-sm md:text-base">E</span>
              Excellent Public School
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-6 font-medium items-center">
              <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              <Link to="/about" className="hover:text-accent transition-colors">About Us</Link>
              <Link to="/academics" className="hover:text-accent transition-colors">Academics</Link>
              <Link to="/gallery" className="hover:text-accent transition-colors">Gallery</Link>
              <Link to="/notices" className="hover:text-accent transition-colors">Notices</Link>
              <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
              <Link to="/fee-payment" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors font-bold shadow-sm text-sm">Pay Fees</Link>
              <Link to="/admissions" className="bg-accent text-primary px-5 py-2 rounded-md hover:bg-yellow-400 transition-colors font-bold shadow-sm">Admissions</Link>
            </nav>

            {/* Mobile Menu Toggle Button */}
            <button 
              className="md:hidden text-white hover:text-accent transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <div className={`md:hidden absolute w-full bg-primary border-t border-white/10 shadow-xl transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'}`}>
          <nav className="flex flex-col px-4 py-6 gap-4 font-medium text-lg">
            <Link to="/" className="block py-2 border-b border-white/10 hover:text-accent transition-colors">Home</Link>
            <Link to="/about" className="block py-2 border-b border-white/10 hover:text-accent transition-colors">About Us</Link>
            <Link to="/academics" className="block py-2 border-b border-white/10 hover:text-accent transition-colors">Academics</Link>
            <Link to="/gallery" className="block py-2 border-b border-white/10 hover:text-accent transition-colors">Gallery</Link>
            <Link to="/notices" className="block py-2 border-b border-white/10 hover:text-accent transition-colors">Notices</Link>
            <Link to="/contact" className="block py-2 border-b border-white/10 hover:text-accent transition-colors">Contact</Link>
            <Link to="/fee-payment" className="bg-green-600 text-white px-5 py-3 rounded-md text-center font-bold shadow-sm hover:bg-green-700 transition-colors mt-1">💳 Pay Fees Online</Link>
            <Link to="/admissions" className="bg-accent text-primary px-5 py-3 rounded-md text-center font-bold shadow-sm hover:bg-yellow-400 transition-colors mt-1">Admissions Open</Link>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-darkText text-gray-300 py-10 mt-10">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 font-heading">
              <span className="bg-accent text-primary rounded-full w-8 h-8 flex items-center justify-center text-sm">E</span>
              Excellent Public School
            </h3>
            <p className="text-sm max-w-sm mb-4">Empowering students with knowledge, skills, and values to excel in the modern world. Shaping leaders of tomorrow since our establishment.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-4 font-heading">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/admissions" className="hover:text-accent transition-colors">Admissions</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-accent transition-colors">Academics</Link></li>
              <li><Link to="/gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
              <li><Link to="/notices" className="hover:text-accent transition-colors">Notices & Circulars</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-4 font-heading">Contact Info</h3>
            <p className="text-sm mb-2 flex items-start gap-2"><span>📍</span> <span>Sanhaula, Bhagalpur<br/>Bihar, India</span></p>
            <p className="text-sm mb-2 flex items-center gap-2"><span>📞</span> <span>+91 98765 43210</span></p>
            <p className="text-sm flex items-center gap-2"><span>✉️</span> <span>info@excellentschool.com</span></p>
          </div>
        </div>
        <div className="text-center text-sm mt-8 pt-4 border-t border-gray-700">
          &copy; {new Date().getFullYear()} Excellent Public School. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
