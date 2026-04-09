import './App.css';
import './styles/style.css';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Header from './components/Header';
import Footer from './components/Footer';

// Public pages
import Home from './pages/Home';
import About from './pages/About';
import Curriculum from './pages/Curriculum';
import Faculties from './pages/Faculties';
import Gallery from './pages/Gallery';
import ParentCorner from './pages/ParentCorner';
import Admissions from './pages/Admissions';
import AdmissionsPayment from './pages/AdmissionsPayment';
import Contact from './pages/Contact';

// Hooks
import useScrollReveal from './hooks/useScrollReveal';

// Admin
import AdminLogin from './pages/admin/Login';
import AdminSetup from './pages/admin/Setup';
import AdminDashboard from './pages/admin/Dashboard';
import AdminGallery from './pages/admin/Gallery';

function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Activate scroll reveal animations globally
  useScrollReveal(location);

  return (
    <>
      {!isAdminRoute && <Header />}
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/faculties" element={<Faculties />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/parents-corner" element={<ParentCorner />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/admissions/payment" element={<AdmissionsPayment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/setup" element={<AdminSetup />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/gallery" element={<AdminGallery />} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
      <Toaster position="top-right" />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
