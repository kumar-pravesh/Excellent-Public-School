import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Notices from './pages/Notices';
import FeePayment from './pages/FeePayment';

// Admin Panel
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminNotices from './pages/admin/AdminNotices';
import AdminGallery from './pages/admin/AdminGallery';
import AdminCurriculum from './pages/admin/AdminCurriculum';
import AdminAdmissions from './pages/admin/AdminAdmissions';
import AdminMessages from './pages/admin/AdminMessages';
import AdminFees from './pages/admin/AdminFees';

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="academics" element={<Academics />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="contact" element={<Contact />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="notices" element={<Notices />} />
          <Route path="fee-payment" element={<FeePayment />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="notices" element={<AdminNotices />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="curriculum" element={<AdminCurriculum />} />
          <Route path="admissions" element={<AdminAdmissions />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="fees" element={<AdminFees />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
